import { Controller, Get, Post, Body, Patch, Param, UseGuards, Request, BadRequestException } from '@nestjs/common';
import { AppealsService } from './appeals.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard'; // Assuming this is correct location
import { Roles } from '../auth/roles.decorator';

@Controller('appeals')
export class AppealsController {
    constructor(private readonly appealsService: AppealsService) { }

    // Public endpoint for creating appeal? 
    // PROBLEM: If they are blocked, they can't login to get a token to call this API if it's protected?
    // User flow: 
    // 1. User tries to login -> Gets 401 "Blocked".
    // 2. Front end sees "Blocked".
    // 3. To submit appeal, we need to know WHO they are.
    // OPTION A: Allow appeals with just email/password? No.
    // OPTION B: Allow login but with restricted permissions? Complex.
    // OPTION C: Create a special 'appeal' endpoint that takes { email, password, reason } to verify identity before submitting?
    // OPTION D: Modify AuthGuard to allow BLOCKED users to access ONLY /appeals route?
    //
    // Let's go with Option C for simplicity and security. 
    // We don't want to complicate the Guard if possible.
    // We'll assume the frontend will ask for credentials again + reason. 
    // Wait, Option C implies we verify password inside this controller.

    // ALTERNATIVE: Use the existing token? 
    // Auth Service throws Unauthorized. So no token issued.
    // So we MUST use a public endpoint that verifies credentials.

    // Let's implement Option C-ish: Post to /appeals/submit with { email, password, reason }.
    // But wait, the user shouldn't be sending password everywhere.
    // Maybe: User logs in, gets a special "BLOCKED" response which might include a temporary restricted token?
    // Or simply: "Submit Appeal" form asks for Email + Password to prove identity.

    @Post('submit')
    async create(@Body() body: { email: string; reason: string }) {
        try {
            console.log('Appeals submit:', body);
            return await this.appealsService.createFromEmail(body.email, body.reason);
        } catch (error) {
            console.error('Appeals error:', error);
            throw new BadRequestException(error.message);
        }
    }


    // Admin Endpoints
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Get('admin')
    findAll() {
        return this.appealsService.findAll();
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles('ADMIN')
    @Patch(':id/status')
    updateStatus(@Param('id') id: string, @Body('status') status: 'APPROVED' | 'REJECTED') {
        return this.appealsService.updateStatus(id, status);
    }
}
