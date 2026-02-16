
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkUser() {
    try {
        const email = 'myadmin@test.com';
        const user = await prisma.user.findUnique({
            where: { email },
        });
        console.log(`User: ${email}`);
        console.log(`Role: ${user ? user.role : 'NOT FOUND'}`);
    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

checkUser();
