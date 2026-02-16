import { Injectable, NotFoundException, Logger, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { PLAN_LIMITS } from '../common/constants/limits';

@Injectable()
export class FlowsService {
  private readonly logger = new Logger(FlowsService.name);

  constructor(private prisma: PrismaService) { }

  async create(userId: string, data: Prisma.FlowCreateWithoutUserInput) {
    // 1. Check Limits
    const rawUser = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        plan: true,
        _count: { select: { flows: true } }
      },
    });

    if (!rawUser) throw new NotFoundException('User not found');

    const user = rawUser as unknown as { plan: string; _count: { flows: number } };
    const limits = PLAN_LIMITS as Record<string, any>;
    const limit = limits[user.plan]?.FLOWS || 1;

    if (user._count.flows >= limit) {
      throw new ForbiddenException(
        `Plan Limit Reached: You can only create ${limit} flows on the ${user.plan} plan. Please upgrade to create more.`,
      );
    }

    // 2. Create Flow
    return this.prisma.flow.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async findAll(userId: string) {
    return this.prisma.flow.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(userId: string, id: string) {
    const flow = await this.prisma.flow.findFirst({
      where: { id, userId },
    });
    if (!flow) {
      throw new NotFoundException(`Flow #${id} not found`);
    }
    return flow;
  }

  async update(userId: string, id: string, data: Prisma.FlowUpdateInput) {
    await this.findOne(userId, id);
    return this.prisma.flow.update({
      where: { id },
      data,
    });
  }

  async remove(userId: string, id: string) {
    await this.findOne(userId, id);
    return this.prisma.flow.delete({
      where: { id },
    });
  }

  async matchAndTrigger(userId: string, text: string) {
    const flows = await this.prisma.flow.findMany({
      where: {
        isActive: true,
        userId: userId, // Only match flows for this user
      },
    });

    this.logger.log(
      `Found ${flows.length} active flows for user ${userId}. Checking against text: "${text}"`,
    );

    for (const flow of flows) {
      this.logger.log(
        `Checking Flow: "${flow.name}" with keywords: ${JSON.stringify(flow.keywords)}`,
      );

      if (Array.isArray(flow.keywords)) {
        const isMatch = flow.keywords.some((keyword) =>
          text.toLowerCase().includes(keyword.toLowerCase()),
        );

        if (isMatch) {
          this.logger.log(`MATCH FOUND! Flow: ${flow.id}`);
          return flow;
        }
      }
    }
    return null;
  }
}
