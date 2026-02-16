const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkFlows() {
    console.log('Checking for active flows...');
    const flows = await prisma.flow.findMany();
    console.log(`Found ${flows.length} flows:`);
    flows.forEach(f => {
        console.log(`- ID: ${f.id}, Name: ${f.name}, Keywords: ${JSON.stringify(f.keywords)}, Active: ${f.isActive}, User: ${f.userId}`);
    });
}

checkFlows()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
