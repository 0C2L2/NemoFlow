import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Res,
  HttpStatus,
  UseGuards,
  Request,
} from '@nestjs/common';
import { InstagramService } from './instagram.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import type { Response } from 'express';

@Controller('instagram')
export class InstagramController {
  constructor(private readonly instagramService: InstagramService) { }

  @Get('webhook')
  verifyWebhook(
    @Query('hub.mode') mode: string,
    @Query('hub.verify_token') token: string,
    @Query('hub.challenge') challenge: string,
    @Res() res: Response,
  ) {
    try {
      const result = this.instagramService.verifyWebhook(
        mode,
        token,
        challenge,
      );
      return res.status(HttpStatus.OK).send(result);
    } catch (error) {
      return res.status(HttpStatus.FORBIDDEN).send('Verification failed');
    }
  }

  @Post('webhook')
  async handleWebhook(@Body() body: any, @Res() res: Response) {
    await this.instagramService.processWebhookEvent(body);
    return res.status(HttpStatus.OK).send('EVENT_RECEIVED');
  }

  @Post('simulate')
  @UseGuards(JwtAuthGuard)
  async simulateEndpoint(
    @Request() req: any,
    @Body() body: { text: string },
    @Res() res: Response,
  ) {
    const result = await this.instagramService.simulateEvent(
      req.user.userId,
      body.text,
    );
    return res.status(HttpStatus.OK).json(result);
  }
  @Post('connect')
  @UseGuards(JwtAuthGuard)
  async connectAccount(
    @Request() req: any,
    @Body() body: { platform: string; username: string },
    @Res() res: Response,
  ) {
    try {
      const account = await this.instagramService.connectAccount(
        req.user.userId,
        body.platform,
        body.username
      );
      return res.status(HttpStatus.CREATED).json(account);
    } catch (error) {
      return res.status(HttpStatus.FORBIDDEN).json({ message: error.message });
    }
  }
}
