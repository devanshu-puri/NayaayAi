import { Worker } from 'bullmq';
// @ts-ignore
import IORedis from 'ioredis';
import dotenv from 'dotenv';
dotenv.config();

const connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379');

export const startWorkers = () => {
    new Worker('judgment-indexer', async job => {
        if (job.name === 'index-all') {
            console.log('Background indexing started...');
            const { runIndexer } = await import('./jobs/indexer');
            await runIndexer();
        }
    }, { connection });

    new Worker('ipfs-validator', async job => {
        if (job.name === 'validate-pins') {
            console.log('IPFS validation started...');
            const { validatePins } = await import('./jobs/ipfs-validator');
            await validatePins();
        }
    }, { connection });

    console.log('Workers started successfully');
};
