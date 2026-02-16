import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { FlowsService } from '../flows/flows.service';
import { PrismaService } from '../prisma/prisma.service';
import { firstValueFrom } from 'rxjs';
import { PLAN_LIMITS } from '../common/constants/limits';

@Injectable()
export class InstagramService {
  private readonly logger = new Logger(InstagramService.name);

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
    private flowsService: FlowsService,
    private prisma: PrismaService,
  ) { }

  // Connect a new Social Account (Mock/Placeholder logic for now)
  async connectAccount(userId: string, platform: string, username: string) {
    // 1. Check Limits
    const rawUser = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, plan: true, _count: { select: { accounts: true } } },
    });

    if (!rawUser) throw new Error('User not found');

    // Force strict structure to avoid inference issues (TS sometimes infers arrays wildly)
    const user = rawUser as unknown as { plan: string; _count: { accounts: number } };

    // Cast PLAN_LIMITS to allow string indexing if Enums mismatch
    const limits = PLAN_LIMITS as Record<string, any>;
    const limit = limits[user.plan]?.ACCOUNTS || 1;

    if (user._count.accounts >= limit) {
      throw new Error(`Plan Limit Reached: You can only connect ${limit} accounts on the ${user.plan} plan.`);
    }

    // 2. Create Account (Mocking token)
    return this.prisma.socialAccount.create({
      data: {
        userId,
        platform,
        username,
        platformUserId: `mock_${Date.now()}`, // Simulated ID
        accessToken: 'mock_token',
      }
    });
  }

  // Verify the webhook is from Meta
  verifyWebhook(mode: string, token: string, challenge: string): string {
    const verifyToken =
      this.configService.get<string>('INSTAGRAM_VERIFY_TOKEN') ||
      'my_verify_token';

    if (mode === 'subscribe' && token === verifyToken) {
      this.logger.log('Webhook verified successfully!');
      return challenge;
    }

    throw new Error('Invalid verification token');
  }

  // Process incoming events
  async processWebhookEvent(body: any) {
    this.logger.log('Received webhook event payload');

    if (body.object === 'instagram') {
      for (const entry of body.entry) {
        // Handle Messaging (DMs)
        if (entry.messaging) {
          for (const event of entry.messaging) {
            await this.handleMessagingEvent(event, entry.id);
          }
        }
      }
      return { status: 'EVENT_PROCESSED' };
    }

    return { status: 'IGNORED' };
  }

  private async handleMessagingEvent(event: any, pageId: string) {
    const senderId = event.sender.id;

    if (event.message && event.message.text) {
      const text = event.message.text;
      this.logger.log(
        `Received DM from ${senderId} to Page ${pageId}: "${text}"`,
      );

      // Resolve User from Page ID
      let userId = 'unknown';
      try {
        const account = await this.prisma.socialAccount.findFirst({
          where: { platformUserId: pageId },
        });
        if (account) {
          userId = account.userId;
        } else {
          this.logger.warn(`No SocialAccount found for Page ID: ${pageId}`);
          // Fallback or return? For now let's try to find a default or return to avoid global match
          return;
        }
      } catch (e) {
        this.logger.error('Error resolving user from page ID', e);
        return;
      }

      await this.matchAndReply(userId, senderId, text);
    }
  }

  // Shared logic for real and simulated events
  async matchAndReply(userId: string, senderId: string, text: string) {
    // Match Logic
    const matchedFlow = await this.flowsService.matchAndTrigger(userId, text);

    if (matchedFlow) {
      this.logger.log(
        `✅ Flow Matched: "${matchedFlow.name}". Sending reply...`,
      );
      const apiResponse = await this.sendDM(
        senderId,
        matchedFlow.responseMessage,
      );

      // Log to DB
      try {
        await this.prisma.messageLog.create({
          data: {
            status: 'SENT',
            flowId: matchedFlow.id,
            // commentId: ... (if we had specific comment linking)
          },
        });
      } catch (e) {
        this.logger.error('Failed to log message to DB', e);
      }

      return {
        matched: true,
        flowName: matchedFlow.name,
        reply: matchedFlow.responseMessage,
        apiResponse,
      };
    } else {
      this.logger.log(`No flow matched for: "${text}"`);
      return { matched: false };
    }
  }

  // Simulation specific entry point
  async simulateEvent(userId: string, text: string) {
    this.logger.log(`[SIMULATION] Text: "${text}" for User: ${userId}`);
    const result = await this.matchAndReply(userId, 'simulator', text);
    return { success: true, ...result };
  }

  // Send DM via Graph API
  async sendDM(recipientId: string, message: string) {
    const accessToken = this.configService.get<string>(
      'INSTAGRAM_ACCESS_TOKEN',
    );
    const url = `https://graph.facebook.com/v19.0/me/messages?access_token=${accessToken}`;

    const payload = {
      recipient: { id: recipientId },
      message: { text: message },
    };

    try {
      if (!accessToken) {
        this.logger.warn('Mocking Graph API Call (No Access Token)');
        this.logger.log(`[MOCK SEND] To: ${recipientId}, Msg: "${message}"`);
        return { success: true, mocked: true };
      }

      const response = await firstValueFrom(
        this.httpService.post(url, payload),
      );
      this.logger.log(`Reply sent successfully: ${response.data}`);
      return response.data;
    } catch (error) {
      this.logger.error(
        'Failed to send DM',
        error.response?.data || error.message,
      );
      // Don't throw to avoid crashing webhook processing
    }
  }
}
