import { Controller, Post, Body, Req, UseGuards, UnauthorizedException } from '@nestjs/common';
import { ClickService } from './click.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AuthService } from '../auth/auth.service'; // Assuming export, or just access Request user

@Controller('billing')
export class ClickController {
    constructor(private readonly clickService: ClickService) { }

    // 1. Create Invoice (Protected, called by User)
    @Post('create-invoice')
    @UseGuards(JwtAuthGuard)
    async createInvoice(@Req() req: any, @Body() body: { amount: number }) {
        console.log('Create Invoice Request:', { user: req.user, body });
        try {
            // Determine plan from amount for simplicity in this mock
            // 19 -> LITE, 79 -> PRO, 299 -> ENTERPRISE
            let plan: any = 'FREE'; // Default
            if (body.amount === 19) plan = 'LITE';
            if (body.amount === 79) plan = 'PRO';
            if (body.amount === 299) plan = 'ENTERPRISE';

            return await this.clickService.createInvoice(req.user.id, body.amount, plan);
        } catch (error) {
            console.error('Error in createInvoice controller:', error);
            throw error;
        }
    }

    // 2. Click Callback (Public, called by Click Servers or Mock Page)
    @Post('click/callback')
    async handleClickCallback(@Body() body: any) {
        // In real app, verify IP address or signature
        return this.clickService.handleCallback(body);
    }
}
