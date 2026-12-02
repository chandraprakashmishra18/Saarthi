
import 'dotenv/config';

import dns from 'node:dns';

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import http from 'node:http';
import { Server } from 'socket.io';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';

// Configure DNS for MongoDB Atlas SRV resolution.
// We verified that these DNS servers resolve your Atlas records.
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Routes
import authRoutes from './routes/auth.js';
import destinationRoutes from './routes/destinations.js';
import postRoutes from './routes/posts.js';
import itineraryRoutes from './routes/itineraries.js';
import messageRoutes from './routes/messages.js';

// Models and utilities
import Message from './models/Message.js';
import { eventBus } from './utils/eventBus.js';

// --------------------------------------------------
// 1. ENVIRONMENT VALIDATION
// --------------------------------------------------

const requiredEnv = [
  'MONGODB_URI',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    console.error(`Missing required environment variable: ${key}`);
    process.exit(1);
  }
}

if (
  process.env.NODE_ENV === 'production' &&
  (
    process.env.JWT_ACCESS_SECRET.length < 32 ||
    process.env.JWT_REFRESH_SECRET.length < 32
  )
) {
  console.error('JWT secrets must contain at least 32 characters.');
  process.exit(1);
}

const PORT = Number(process.env.PORT) || 5000;

const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// --------------------------------------------------
// 2. EXPRESS AND HTTP SERVER
// --------------------------------------------------

const app = express();
const server = http.createServer(app);

// --------------------------------------------------
// 3. SOCKET.IO CONFIGURATION
// --------------------------------------------------

const io = new Server(server, {
  cors: {
    origin: CLIENT_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST'],
  },
});

// --------------------------------------------------
// 4. SECURITY AND MIDDLEWARE
// --------------------------------------------------

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: 'cross-origin',
    },
  })
);

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// --------------------------------------------------
// 5. API RATE LIMITING
// --------------------------------------------------

app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      message: 'Too many requests. Please try again later.',
    },
  })
);

// --------------------------------------------------
// 6. DOMAIN EVENTS
// --------------------------------------------------

eventBus.on('post:created', (event) => {
  console.log('Domain event: post created', event.postId);
});

// --------------------------------------------------
// 7. HEALTH CHECK
// --------------------------------------------------

app.get('/api/health', (req, res) => {
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    ok: connected,
    service: 'saarthi-api',
    database: connected ? 'connected' : 'disconnected',
    databaseName: connected ? mongoose.connection.name : null,
    environment: process.env.NODE_ENV || 'development',
  });
});

// --------------------------------------------------
// 8. API ROUTES
// --------------------------------------------------

app.use('/api/auth', authRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/itineraries', itineraryRoutes);
app.use('/api/messages', messageRoutes);

// --------------------------------------------------
// 9. SOCKET.IO AUTHENTICATION
// --------------------------------------------------

io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error('Authentication required'));
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET
    );

    if (!decoded.sub) {
      return next(new Error('Invalid access token'));
    }

    socket.user = decoded;
    next();
  } catch {
    next(new Error('Invalid or expired access token'));
  }
});

// --------------------------------------------------
// 10. SOCKET.IO EVENTS
// --------------------------------------------------

io.on('connection', (socket) => {
  console.log(`Authenticated socket connected: ${socket.id}`);

  socket.on('conversation:join', (conversationId) => {
    if (
      typeof conversationId !== 'string' ||
      conversationId.length === 0 ||
      conversationId.length > 100
    ) {
      return;
    }

    // IMPORTANT:
    // Add a database membership check here before production.
    // Only conversation participants should be allowed to join.

    socket.join(conversationId);
  });

  socket.on('message:send', async (payload) => {
    try {
      const text =
        typeof payload?.text === 'string'
          ? payload.text.trim()
          : '';

      const conversationId = payload?.conversationId;

      if (
        !text ||
        text.length > 2000 ||
        typeof conversationId !== 'string' ||
        conversationId.length === 0 ||
        conversationId.length > 100
      ) {
        socket.emit('message:error', {
          message: 'Invalid message data.',
        });
        return;
      }

      const message = await Message.create({
        conversationId,
        sender: socket.user.sub,
        text,
      });

      const populatedMessage = await message.populate(
        'sender',
        'name'
      );

      io.to(conversationId).emit(
        'message:new',
        populatedMessage
      );
    } catch (error) {
      console.error('Message sending failed:', error);

      socket.emit('message:error', {
        message: 'Message could not be sent.',
      });
    }
  });

  socket.on('disconnect', (reason) => {
    console.log(`Socket disconnected: ${reason}`);
  });
});

// --------------------------------------------------
// 11. NOT FOUND HANDLER
// --------------------------------------------------

app.use((req, res) => {
  res.status(404).json({
    message: 'API endpoint not found.',
  });
});

// --------------------------------------------------
// 12. GLOBAL ERROR HANDLER
// --------------------------------------------------

app.use((err, req, res, next) => {
  console.error('API Error:', err);

  const statusCode = err.status || 500;

  res.status(statusCode).json({
    message:
      process.env.NODE_ENV === 'production'
        ? 'Internal server error.'
        : err.message || 'Internal server error.',
  });
});

// --------------------------------------------------
// 13. MONGODB ATLAS CONNECTION
// --------------------------------------------------

async function connectDatabase() {
  try {
    console.log('Connecting to MongoDB Atlas...');

    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 20000,
      connectTimeoutMS: 20000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 1,
    });

    console.log('MongoDB Atlas connected successfully');
    console.log('Database:', mongoose.connection.name);

  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
}

// --------------------------------------------------
// 14. DATABASE CONNECTION EVENTS
// --------------------------------------------------

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB connection disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB connection restored');
});

mongoose.connection.on('error', (error) => {
  console.error('MongoDB error:', error.message);
});

// --------------------------------------------------
// 15. GRACEFUL SHUTDOWN
// --------------------------------------------------

let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;

  console.log(`${signal} received. Shutting down Saarthi API...`);

  const forceExit = setTimeout(() => {
    console.error('Graceful shutdown timed out.');
    process.exit(1);
  }, 10000);

  forceExit.unref();

  server.close(async () => {
    try {
      await mongoose.disconnect();
      console.log('MongoDB disconnected');

      await new Promise((resolve) => {
        io.close(resolve);
      });

      console.log('Saarthi API stopped successfully');
      process.exit(0);

    } catch (error) {
      console.error('Shutdown error:', error);
      process.exit(1);
    }
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// --------------------------------------------------
// 16. START APPLICATION
// --------------------------------------------------

async function startServer() {
  try {
    await connectDatabase();

    server.listen(PORT, '0.0.0.0', () => {
      console.log('------------------------------------');
      console.log('       SAARTHI BACKEND STARTED');
      console.log('------------------------------------');
      console.log(`API Port: ${PORT}`);
      console.log(`Client: ${CLIENT_ORIGIN}`);
      console.log(`Database: ${mongoose.connection.name}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log('------------------------------------');
    });

  } catch (error) {
    console.error('Saarthi API startup failed:', error.message);
    process.exit(1);
  }
}

startServer();
