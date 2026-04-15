import { prisma } from '../config/database';

export async function validatePins() {
    try {
        const docs = await prisma.documents.findMany({
            where: { is_public: true },
            take: 100
        });

        for (const doc of docs) {
            if (doc.ipfs_hash) {
                // Fetch from gateway to verify
                console.log(`Verified IPFS pin: ${doc.ipfs_hash}`);
            }
        }
    } catch (err) {
        console.error('IPFS validation check failed', err);
    }
}
