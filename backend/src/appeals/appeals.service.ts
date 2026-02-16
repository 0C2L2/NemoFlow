import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppealsService {
    constructor(private prisma: PrismaService) { }

    async createFromEmail(email: string, reason: string) {
        const user = await this.prisma.user.findUnique({ where: { email } });
        if (!user) throw new Error('User not found');

        if (user.status !== 'BLOCKED') {
            throw new Error('User is not blocked.');
        }

        const existing = await this.prisma.appeal.findFirst({
            where: { userId: user.id, status: 'PENDING' }
        });
        if (existing) {
            throw new Error('You already have a pending appeal.');
        }

        return this.prisma.appeal.create({
            data: {
                userId: user.id,
                reason,
            },
        });
    }

    async create(userId: string, reason: string) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!user) throw new Error('User not found');

        // Check if pending appeal exists
        const existing = await this.prisma.appeal.findFirst({
            where: { userId, status: 'PENDING' }
        });
        if (existing) {
            throw new Error('You already have a pending appeal.');
        }

        return this.prisma.appeal.create({
            data: {
                userId,
                reason,
            },
        });
    }

    async findAll() {
        return this.prisma.appeal.findMany({
            include: {
                user: { select: { email: true, name: true, status: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async updateStatus(id: string, status: 'APPROVED' | 'REJECTED') {
        const appeal = await this.prisma.appeal.update({
            where: { id },
            data: { status },
            include: { user: true }
        });

        // If approved, unblock the user
        if (status === 'APPROVED') {
            await this.prisma.user.update({
                where: { id: appeal.userId },
                data: { status: 'ACTIVE' }
            });
        }

        return appeal;
    }
}
