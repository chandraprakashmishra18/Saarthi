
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

// Configure DNS before MongoDB Atlas SRV resolution
dns.setServers(['8.8.8.8', '1.1.1.1']);

// Routes
import authRoutes from './routes/auth.js';
import destinationRoutes from './routes/destinations.js';
import postRoutes from './routes/posts.js';
import itineraryRoutes from './routes/itineraries.js';
import messageRoutes from './routes/messages.js';
import userRoutes from './routes/users.js';
import mediaRoutes from './routes/media.js';
import passportRoutes from './routes/passport.js';
import communityRoutes from './routes/community.js';
import highlightRoutes from './routes/highlights.js';

// Models and utilities
import Message from './models/Message.js';
import { eventBus } from './utils/eventBus.js';

// Environment validation
const requiredEnv = [
  'MONGODB_URI',
  'JWT_ACCESS_SECRET',
  'JWT_REFRESH_SECRET',
];

for (const key of requiredEnv) {
  if (!process.env[key]) {
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
}

if (process.env.JWT_ACCESS_SECRET.length < 32) {
  console.error('JWT_ACCESS_SECRET must be at least 32 characters.');
  process.exit(1);
}

if (process.env.JWT_REFRESH_SECRET.length < 32) {
  console.error('JWT_REFRESH_SECRET must be at least 32 characters.');
  process.exit(1);
}

const PORT = Number(process.env.PORT) || 5000;
const configuredClientOrigins = (
  process.env.CLIENT_ORIGINS || process.env.CLIENT_ORIGIN || 'http://localhost:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const CLIENT_ORIGINS = new Set(configuredClientOrigins);

// Local development often uses both localhost and a LAN hostname. Keep the
// configured origin explicit, while allowing the loopback frontend origins.
if (process.env.NODE_ENV !== 'production') {
  CLIENT_ORIGINS.add('http://localhost:5173');
  CLIENT_ORIGINS.add('http://127.0.0.1:5173');
}
const isAllowedClientOrigin = (origin) => !origin || CLIENT_ORIGINS.has(origin);

const app = express();
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
  cors: {
    origin: (origin, callback) => callback(null, isAllowedClientOrigin(origin)),
    credentials: true,
  },
});

// Security middleware
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: 'cross-origin',
    },
  })
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (isAllowedClientOrigin(origin)) return callback(null, true);
      return callback(new Error('Origin is not allowed by CORS'));
    },
    credentials: true,
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// Rate limiting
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

// Domain events
eventBus.on('post:created', (event) => {
  console.log('Domain event: post created', event.postId);
});

// Health endpoint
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

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/destinations', destinationRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/itineraries', itineraryRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/users', userRoutes);
app.use('/api/passport', passportRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/highlights', highlightRoutes);

// Socket.IO authentication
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

// Socket.IO events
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

    // TODO: Verify conversation membership before joining.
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

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: 'API endpoint not found.',
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('API Error:', req.method, req.path, err.name);

  const statusCode = err.status || 500;

  res.status(statusCode).json({
    message:
      process.env.NODE_ENV === 'production'
        ? 'Internal server error.'
        : err.message || 'Internal server error.',
  });
});

// MongoDB connection
async function connectDatabase() {
  console.log('Connecting to MongoDB Atlas...');

  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 20000,
      connectTimeoutMS: 20000,
      family: 4,
    });

    console.log('MongoDB Atlas connected successfully');
    console.log('Database:', mongoose.connection.name);
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    throw error;
  }
}

// Graceful shutdown
let shuttingDown = false;

async function shutdown(signal) {
  if (shuttingDown) return;

  shuttingDown = true;
  console.log(`${signal} received. Shutting down Saarthi API...`);

  server.close(async () => {
    try {
      await mongoose.disconnect();
      console.log('MongoDB disconnected');
      process.exit(0);
    } catch (error) {
      console.error('Shutdown error:', error);
      process.exit(1);
    }
  });

  setTimeout(() => {
    console.error('Forced shutdown after timeout.');
    process.exit(1);
  }, 10000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// Start server after successful database connection
async function startServer() {
  try {
    await connectDatabase();

    server.listen(PORT, '0.0.0.0', () => {
      console.log('');
      console.log('================================');
      console.log('     SAARTHI BACKEND STARTED');
      console.log('================================');
      console.log(`API Port: ${PORT}`);
      console.log(`Clients: ${[...CLIENT_ORIGINS].join(', ')}`);
      console.log(`Database: ${mongoose.connection.name}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
      console.log('================================');
      console.log('');
    });
  } catch (error) {
    console.error('Saarthi API startup failed:', error.message);
    process.exit(1);
  }
}

startServer();
