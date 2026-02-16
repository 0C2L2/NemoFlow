import { Controller, Get, Param, Query } from '@nestjs/common';
import { BlogService } from './blog.service';

@Controller('blog')
export class BlogController {
    constructor(private readonly blogService: BlogService) { }

    @Get()
    findAll(@Query('search') search: string, @Query('category') category: string) {
        return this.blogService.findAllPublished(search, category);
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.blogService.findOneBySlug(slug);
    }
}
