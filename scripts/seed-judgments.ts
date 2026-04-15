import { prisma } from '../backend/src/config/database';
import { qdrant } from '../backend/src/config/qdrant';
import { generateEmbeddings } from '../backend/src/ai/rag-engine';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';
dotenv.config();

const sampleJudgments = [
    {
        citation: "AIR 1954 SC 282", // Example
        court: "Supreme Court of India",
        judges: ["Mahajan, Mehar Chand (CJ)"],
        judgment_date: new Date("1954-03-15"),
        case_type: "Constitutional",
        acts: ["Constitution of India", "Article 32"],
        sections: ["Article 14", "Article 19"],
        summary: "Landmark judgment on the right to equality and fundamental rights regarding state action...",
        headnotes: "State action affecting fundamental rights...",
        outcome: "Petition Allowed"
    },
    {
        citation: "1973 (4) SCC 225", // Kesavananda Bharati
        court: "Supreme Court of India",
        judges: ["S.M. Sikri (CJ)"],
        judgment_date: new Date("1973-04-24"),
        case_type: "Constitutional",
        acts: ["Constitution of India"],
        sections: ["Article 368"],
        summary: "Established the Basic Structure Doctrine. Parliament cannot alter the basic structure of the Constitution.",
        headnotes: "Basic structure doctrine",
        outcome: "Partially Allowed"
    }
];

async function seed() {
    console.log("Seeding judgments...");
    for (const doc of sampleJudgments) {
        const id = uuidv4();
        const textToEmbed = `${doc.citation}. ${doc.summary}. ${doc.outcome}`;
        const embedding = await generateEmbeddings(textToEmbed);
        
        await qdrant.upsert('indian_judgments', {
            wait: true,
            points: [{
                id: id,
                vector: embedding,
                payload: { ...doc, id }
            }]
        });

        await prisma.judgments.create({
            data: {
                ...doc,
                qdrant_id: id
            }
        });
        console.log(`Seeded: ${doc.citation}`);
    }
    console.log("Seeding complete.");
}

seed().catch(console.error).finally(()=>prisma.$disconnect());
