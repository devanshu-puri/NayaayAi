// We will require ioredis manually
const Redis = require('ioredis');
import dotenv from 'dotenv';

dotenv.config();

export const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
