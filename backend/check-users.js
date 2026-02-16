const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');

async function main() {
    const count = await prisma.user.count();
    console.log(`User count: ${count}`);

    if (count === 0) {
        console.log('Database empty. Creating default admin...');
        const hashedPassword = await bcrypt.hash('password123', 10);
        await prisma.user.create({
            data: {
                email: 'admin@example.com',
                password: hashedPassword,
                name: 'Admin User',
                role: 'ADMIN',
                status: 'ACTIVE'
            }
        });
        console.log('Created admin@example.com / password123');
    } else {
        const users = await prisma.user.findMany();
        console.log('Existing users:', users.map(u => ({ email: u.email, status: u.status, role: u.role })));
    }
}

main()
    .catch(e => console.error(e))
    .finally(async () => await prisma.$disconnect());
