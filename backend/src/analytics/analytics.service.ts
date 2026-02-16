import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private prisma: PrismaService) {}

  async getRecentActivity(userId: string) {
    return this.prisma.messageLog.findMany({
      where: {
        flow: {
          userId: userId,
        },
      },
      include: {
        flow: true,
      },
      orderBy: {
        sentAt: 'desc',
      },
      take: 50,
    });
  }

  async getStats(userId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalMessages = await this.prisma.messageLog.count({
      where: {
        flow: {
          userId: userId,
        },
      },
    });

    const messagesToday = await this.prisma.messageLog.count({
      where: {
        flow: {
          userId: userId,
        },
        sentAt: {
          gte: today,
        },
      },
    });

    return {
      totalMessages,
      messagesToday,
    };
  }
}
