import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { TeamService } from './team.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Prisma } from '@prisma/client';

@Controller('admin/team')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminTeamController {
    constructor(private readonly teamService: TeamService) { }

    @Get()
    findAll() {
        return this.teamService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.teamService.findOne(id);
    }

    @Post()
    create(@Body() data: Prisma.TeamMemberCreateInput) {
        return this.teamService.create(data);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() data: Prisma.TeamMemberUpdateInput) {
        return this.teamService.update(id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.teamService.delete(id);
    }
}
