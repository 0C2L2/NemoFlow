import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) { }

  async getAllUsers(search?: string) {
    const where: any = {};
    if (search) {
      where.OR = [
        { email: { contains: search, mode: 'insensitive' } },
        { name: { contains: search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        status: true,
        tier: true,
        plan: true,
        createdAt: true,
        _count: {
          select: { flows: true, accounts: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getUserDetails(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: {
        accounts: true,
        flows: true,
        competitors: true,
        transactions: { orderBy: { createdAt: 'desc' } },
        appeals: { orderBy: { createdAt: 'desc' } },
        _count: {
          select: { flows: true, accounts: true },
        },
      },
    });

    if (user) {
      // Manually count transactions if needed or return array length
      return {
        ...user,
        _count: {
          ...user._count,
          transactions: user.transactions.length
        }
      }
    }
    return null;
  }

  async updateUserStatus(userId: string, status: any) {
    return this.prisma.user.update({
      where: { id: userId },
      data: { status },
    });
  }

  async getStats() {
    const [

      allUsers,
      totalFlows,
      totalMessages,
      totalAccounts,
      totalPosts,
      totalComments,
    ] = await Promise.all([
      this.prisma.user.findMany({ select: { createdAt: true } }),
      this.prisma.flow.count(),
      this.prisma.messageLog.count(),
      this.prisma.socialAccount.count(),
      this.prisma.post.count(),
      this.prisma.comment.count(),
    ]);

    const totalUsers = allUsers.length;

    // Time-based user stats
    const now = new Date();
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const users24h = allUsers.filter((u) => u.createdAt >= oneDayAgo).length;
    const users7d = allUsers.filter((u) => u.createdAt >= sevenDaysAgo).length;
    const users30d = allUsers.filter((u) => u.createdAt >= thirtyDaysAgo).length;

    // Aggregate for Chart (Group by YYYY-MM-DD)
    const signupsByDay: Record<string, number> = {};
    allUsers.forEach((u) => {
      const date = u.createdAt.toISOString().split('T')[0];
      signupsByDay[date] = (signupsByDay[date] || 0) + 1;
    });

    const signupsHistory = Object.entries(signupsByDay)
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-30); // Last 30 active days

    const recentActivity = await this.prisma.messageLog.findMany({
      take: 5,
      orderBy: { sentAt: 'desc' },
      include: { flow: { select: { name: true } } },
    });

    return {
      counts: {
        users: totalUsers,
        users24h,
        users7d,
        users30d,
        flows: totalFlows,
        messages: totalMessages,
        accounts: totalAccounts,
        posts: totalPosts,
        comments: totalComments,
      },
      signupsHistory,
      recentActivity,
    };
  }

  // --- Flows (Existing) ---
  async getAllFlows() {
    return this.prisma.flow.findMany({
      select: {
        id: true,
        name: true,
        triggerType: true,
        isActive: true,
        createdAt: true,
        user: { select: { email: true, name: true } },
        _count: { select: { messagesSent: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteFlow(id: string) {
    return this.prisma.flow.delete({ where: { id } });
  }

  // --- Activity (Existing) ---
  async getAllActivity() {
    return this.prisma.messageLog.findMany({
      include: {
        flow: {
          select: {
            name: true,
            user: { select: { email: true } },
          },
        },
      },
      orderBy: { sentAt: 'desc' },
      take: 100,
    });
  }

  // --- Social Accounts (Existing) ---
  async getAllSocialAccounts() {
    return this.prisma.socialAccount.findMany({
      select: {
        id: true,
        platform: true,
        username: true,
        createdAt: true,
        user: { select: { email: true, name: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // --- Posts ---
  async getAllPosts() {
    return this.prisma.post.findMany({
      include: {
        socialAccount: {
          select: { username: true, platform: true },
        },
        _count: { select: { comments: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deletePost(id: string) {
    return this.prisma.post.delete({ where: { id } });
  }

  // --- Comments ---
  async getAllComments() {
    return this.prisma.comment.findMany({
      include: {
        post: { select: { platformId: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  async deleteComment(id: string) {
    return this.prisma.comment.delete({ where: { id } });
  }

  // --- Insights ---
  async getAllInsights() {
    return this.prisma.postInsight.findMany({
      include: {
        post: { select: { platformId: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // --- Competitors ---
  async getAllCompetitors() {
    return this.prisma.competitor.findMany({
      include: { user: { select: { email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async deleteCompetitor(id: string) {
    return this.prisma.competitor.delete({ where: { id } });
  }
}
