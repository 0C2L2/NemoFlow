import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BlogService } from './blog.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { Prisma } from '@prisma/client';

@Controller('admin/blog')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class AdminBlogController {
    constructor(private readonly blogService: BlogService) { }

    @Get()
    findAll() {
        return this.blogService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.blogService.findOne(id);
    }

    @Post()
    create(@Body() data: Prisma.BlogPostCreateInput) {
        return this.blogService.create(data);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() data: Prisma.BlogPostUpdateInput) {
        return this.blogService.update(id, data);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.blogService.delete(id);
    }
}
