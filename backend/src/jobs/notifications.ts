import { prisma } from '../config/database';

export async function sendNotifications() {
    try {
        console.log('Sending notifications (mocked)');
        const upcomingCases = await prisma.cases.findMany({
            where: {
                next_hearing_date: {
                    gte: new Date(),
                    lte: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
                }
            }
        });
        
        for (const caseRec of upcomingCases) {
            console.log(`Notification: Upcoming hearing for case ${caseRec.id}`);
        }
    } catch (error) {
        console.error('Notification jobs failed', error);
    }
}
