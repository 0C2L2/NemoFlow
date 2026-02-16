import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, TransactionStatus, SubscriptionStatus, Plan } from '@prisma/client';

@Injectable()
export class ClickService {
    constructor(private prisma: PrismaService) { }

    // 1. Initiate Transaction (Called by Frontend)
    async createInvoice(userId: string, amount: number, plan: any) {
        // Create a pending transaction
        const transaction = await this.prisma.transaction.create({
            data: {
                user: { connect: { id: userId } },
                amount,
                merchantTransId: '', // Will update with ID
                status: TransactionStatus.PENDING,
            },
        });

        // We use the UUID as the merchantTransId for simplicity
        const updated = await this.prisma.transaction.update({
            where: { id: transaction.id },
            data: { merchantTransId: transaction.id },
        });

        return {
            transactionId: updated.id,
            amount: updated.amount,
            plan: plan,
        };
    }

    // 2. Handle Click Webhook (Prepare & Complete)
    async handleCallback(data: any) {
        const action = Number(data.action);
        const clickTransId = data.click_trans_id;
        const merchantTransId = data.merchant_trans_id;
        const amount = Number(data.amount);
        const error = Number(data.error);

        if (error !== 0) {
            console.log('Click error received:', error);
            return { error: -1, error_note: 'Error passed from click' };
        }

        // Find Transaction
        const transaction = await this.prisma.transaction.findUnique({
            where: { id: merchantTransId },
            include: { user: true },
        });

        if (!transaction) {
            return { error: -5, error_note: 'User does not exist' }; // Click specific error for user/order not found
        }

        // Check Amount (Allow slight float differences if needed, but standard is exact)
        if (Math.abs(transaction.amount - amount) > 0.01) {
            return { error: -2, error_note: 'Incorrect parameter amount' };
        }

        // ACTION: PREPARE (0)
        if (action === 0) {
            // Validate everything is OK
            // Update transaction with clickTransId
            await this.prisma.transaction.update({
                where: { id: merchantTransId },
                data: { clickTransId: String(clickTransId) },
            });

            return {
                click_trans_id: clickTransId,
                merchant_trans_id: merchantTransId,
                merchant_prepare_id: merchantTransId,
                error: 0,
                error_note: 'Success',
            };
        }

        // ACTION: COMPLETE (1)
        if (action === 1) {
            const transactionId = data.merchant_prepare_id || merchantTransId;

            // Check if already paid
            if (transaction.status === TransactionStatus.PAID) {
                return {
                    click_trans_id: clickTransId,
                    merchant_trans_id: merchantTransId,
                    merchant_confirm_id: transactionId,
                    error: 0,
                    error_note: 'Already paid',
                };
            }

            // Update Transaction Status
            await this.prisma.transaction.update({
                where: { id: transactionId },
                data: { status: TransactionStatus.PAID },
            });

            // Activate User Subscription
            // Determine Plan duration (e.g., 30 days)
            const expiresAt = new Date();
            expiresAt.setDate(expiresAt.getDate() + 30);

            // Guess plan from amount (Simulated logic) 
            // In real app, transaction would store the plan ID.
            // For now: 19 = Lite, 79 = Pro, 299 = Enterprise
            let plan: Plan = Plan.FREE;
            if (transaction.amount === 19) plan = Plan.LITE;
            if (transaction.amount === 79) plan = Plan.PRO;
            if (transaction.amount === 299) plan = Plan.ENTERPRISE;

            await this.prisma.user.update({
                where: { id: transaction.userId },
                data: {
                    subscriptionStatus: SubscriptionStatus.ACTIVE,
                    plan: plan,
                    planExpiresAt: expiresAt
                },
            });

            return {
                click_trans_id: clickTransId,
                merchant_trans_id: merchantTransId,
                merchant_confirm_id: transactionId,
                error: 0,
                error_note: 'Success',
            };
        }

        return { error: -3, error_note: 'Action not found' };
    }
}
