import { prisma } from '../config/database';
import { qdrant } from '../config/qdrant';
import { generateEmbeddings } from '../ai/rag-engine';

export async function runIndexer() {
    try {
        const unindexed = await prisma.judgments.findMany({
            where: { qdrant_id: null },
            take: 50
        });

        for (const doc of unindexed) {
            const textToEmbed = `${doc.citation}. ${doc.summary}. ${doc.outcome}`;
            const embedding = await generateEmbeddings(textToEmbed);
            
            const pointId = doc.id;
            
            await qdrant.upsert('indian_judgments', {
                wait: true,
                points: [{
                    id: pointId as any,
                    vector: embedding,
                    payload: doc as any
                }]
            });

            await prisma.judgments.update({
                where: { id: doc.id },
                data: { qdrant_id: pointId }
            });
        }
    } catch (err) {
        console.error('Indexer failed', err);
    }
}
