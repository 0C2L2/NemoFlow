import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { FaqService } from './faq.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Prisma } from '@prisma/client';

@Controller('admin/faq')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminFaqController {
    constructor(private readonly faqService: FaqService) { }

    @Get()
    findAll() {
        return this.faqService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.faqService.findOne(id);
    }

    @Post()
    create(@Body() data: Prisma.FaqItemCreateInput) {
        // If order is not provided, maybe set it to last? For now simple create.
        return this.faqService.create(data);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() data: Prisma.FaqItemUpdateInput) {
        return this.faqService.update(id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.faqService.delete(id);
    }
}
