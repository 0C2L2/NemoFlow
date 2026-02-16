import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { PartnerService } from './partner.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Prisma } from '@prisma/client';

@Controller('admin/partners')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminPartnerController {
    constructor(private readonly partnerService: PartnerService) { }

    @Get()
    findAll() {
        return this.partnerService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.partnerService.findOne(id);
    }

    @Post()
    create(@Body() data: Prisma.PartnerCreateInput) {
        return this.partnerService.create(data);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() data: Prisma.PartnerUpdateInput) {
        return this.partnerService.update(id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.partnerService.delete(id);
    }
}
