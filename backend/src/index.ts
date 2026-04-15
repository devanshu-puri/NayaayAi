import express from 'express';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import { apiLimiter } from './middleware/rateLimiter';

import authRoutes from './routes/auth';
import casesRoutes from './routes/cases';
import docRoutes from './routes/documents';
import emergencyRoutes from './routes/emergency';
import odrRoutes from './routes/odr';
import lawyersRoutes from './routes/lawyers';
import rightsRoutes from './routes/rights';
import limitationRoutes from './routes/limitation';
import schemesRoutes from './routes/schemes';
import predictRoutes from './routes/predict';
import chatRoutes from './routes/chat';
import voiceRoutes from './routes/voice';

import { Queue } from 'bullmq';
// @ts-ignore
import IORedis from 'ioredis';
import { startWorkers } from './worker';

dotenv.config();

const app = express();
const server = http.createServer(app);

// Socket.io setup
export const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(apiLimiter);

// Mount Routes
app.use('/api/auth', authRoutes);
app.use('/api/cases', casesRoutes);
app.use('/api/documents', docRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/odr', odrRoutes);
app.use('/api/lawyers', lawyersRoutes);
app.use('/api/rights', rightsRoutes);
app.use('/api/limitation', limitationRoutes);
app.use('/api/schemes', schemesRoutes);
app.use('/api/predict-case', predictRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/voice', voiceRoutes);

// Healthcheck
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Init Queues & Workers
const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');
export const indexerQueue = new Queue('judgment-indexer', { connection });
export const validatorQueue = new Queue('ipfs-validator', { connection });

startWorkers();

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
