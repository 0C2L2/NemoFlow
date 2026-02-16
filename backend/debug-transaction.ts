
import { PrismaClient, TransactionStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const user = await prisma.user.findFirst();
    if (!user) {
        console.log('No users found');
        return;
    }
    console.log('Found user:', user.id);

    try {
        const transaction = await prisma.transaction.create({
            data: {
                user: { connect: { id: user.id } },
                amount: 100,
                merchantTransId: '',
                status: TransactionStatus.PENDING,
            },
        });
        console.log('Transaction created:', transaction);
    } catch (e) {
        console.error('Error creating transaction:', e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
