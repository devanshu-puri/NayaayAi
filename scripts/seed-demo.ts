import { prisma } from '../backend/src/config/database';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();

async function seedDemo() {
    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash('nayaay123', salt);

    console.log("Seeding Demo User...");
    const user = await prisma.users.upsert({
        where: { email: 'demo@nayaay.ai' },
        update: {},
        create: {
            email: 'demo@nayaay.ai',
            name: 'Priya Sharma',
            phone: '9876543210',
            password_hash: hash,
            role: 'user',
            wallet_address: '0x1234567890abcdef1234567890abcdef12345678'
        }
    });

    console.log("Seeding Demo Lawyer...");
    const lawyerUser = await prisma.users.upsert({
        where: { email: 'lawyer@nayaay.ai' },
        update: {},
        create: {
            email: 'lawyer@nayaay.ai',
            name: 'Advocate Rahul Verma',
            phone: '9876543211',
            password_hash: hash,
            role: 'lawyer'
        }
    });

    await prisma.lawyers.upsert({
        where: { bar_council_id: 'D/1234/2010' },
        update: {},
        create: {
            user_id: lawyerUser.id,
            bar_council_id: 'D/1234/2010',
            specialization: ['Criminal Law', 'Constitutional Law'],
            experience_years: 15,
            languages: ['English', 'Hindi'],
            courts: ['Supreme Court', 'Delhi High Court'],
            rating: 4.8,
            total_cases: 300,
            hourly_rate: 5000,
            verified: true
        }
    });

    console.log("Seeding Schemes...");
    await prisma.government_schemes.upsert({
        where: { scheme_code: 'NALSA_FREE_LEGAL' },
        update: {},
        create: {
            scheme_name: 'Free Legal Aid (NALSA)',
            scheme_code: 'NALSA_FREE_LEGAL',
            ministry: 'Ministry of Law and Justice',
            category: 'Legal Aid',
            description: 'Free legal services for the weaker sections of society.',
            documents_required: ['Aadhaar', 'Income Certificate']
        }
    });

    console.log("Done.");
}

seedDemo().catch(console.error).finally(()=>prisma.$disconnect());
