const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Fetching Message Logs directly from DB...');
    const logs = await prisma.messageLog.findMany({
        take: 10,
        orderBy: { sentAt: 'desc' },
        include: { flow: true }
    });

    if (logs.length === 0) {
        console.log('No logs found.');
    } else {
        console.table(logs.map(l => ({
            ID: l.id,
            Status: l.status,
            Flow: l.flow?.name || 'N/A',
            Time: l.sentAt
        })));
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
