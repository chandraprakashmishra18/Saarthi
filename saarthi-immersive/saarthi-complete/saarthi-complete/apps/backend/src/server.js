
import 'dotenv/config';

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import http from 'http';
import { Server } from 'socket.io';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';

// Routes
import authRoutes from './routes/auth.js';
import destinationRoutes from './routes/destinations.js';
import postRoutes from './routes/posts.js';
import itineraryRoutes from './routes/itineraries.js';
import messageRoutes from './routes/messages.js';

// Models and utilities
import Message from './models/Message.js';
import { eventBus } from './utils/eventBus.js';

// Validate environment variables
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

const PORT = Number(process.env.PORT) || 5000;
const CLIENT_ORIGIN =
  process.env.CLIENT_ORIGIN || 'http://localhost:5173';

const app = express();
const server = http.createServer(app);

// Socket.IO configuration
const io = new Server(server, {
  cors: {
    origin: CLIENT_ORIGIN,
    credentials: true,
  },
});

// Security and middleware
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
  })
);

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// API rate limiting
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

// Health check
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
app.use('/api/itineraries', itineraryRoutes);
app.use('/api/messages', messageRoutes);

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
  } catch (error) {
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

    // TODO: Verify the authenticated user belongs to this
    // conversation before allowing them to join its room.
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

// Not found handler
app.use((req, res) => {
  res.status(404).json({
    message: 'API endpoint not found.',
  });
});

// Global error handler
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

// MongoDB connection
async function connectDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    });

    console.log('MongoDB Atlas connected successfully');
    console.log('Database:', mongoose.connection.name);
  } catch (error) {
    console.error(
      'MongoDB connection failed:',
      error.message
    );

    throw error;
  }
}

// Graceful shutdown
async function shutdown(signal) {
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
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

// Start application only after MongoDB connects
async function startServer() {
  try {
    await connectDatabase();

    server.listen(PORT, '0.0.0.0', () => {
      console.log(`Saarthi API listening on port ${PORT}`);
      console.log(`Health: http://localhost:${PORT}/api/health`);
    });
  } catch (error) {
    console.error('Saarthi API startup failed:', error.message);
    process.exit(1);
  }
}

startServer();
