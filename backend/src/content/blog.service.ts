import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class BlogService {
    constructor(private prisma: PrismaService) { }

    // Public Methods
    async findAllPublished(query?: string, category?: string) {
        const where: Prisma.BlogPostWhereInput = {
            isPublished: true,
        };

        if (query) {
            where.OR = [
                { title: { contains: query, mode: 'insensitive' } },
                { excerpt: { contains: query, mode: 'insensitive' } },
            ];
        }

        if (category && category !== 'All') {
            where.category = category;
        }

        return this.prisma.blogPost.findMany({
            where,
            orderBy: { publishedAt: 'desc' },
        });
    }

    async findOneBySlug(slug: string) {
        const post = await this.prisma.blogPost.findUnique({
            where: { slug },
        });
        if (!post || !post.isPublished) {
            throw new NotFoundException('Post not found');
        }
        return post;
    }

    // Admin Methods
    async findAll(query?: string) {
        // Admin sees everything
        return this.prisma.blogPost.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const post = await this.prisma.blogPost.findUnique({ where: { id } });
        if (!post) throw new NotFoundException('Post not found');
        return post;
    }

    async create(data: Prisma.BlogPostCreateInput) {
        // Auto-generate slug if not provided? Frontend should provide it usually.
        // If slug exists, Prisma throws.
        return this.prisma.blogPost.create({ data });
    }

    async update(id: string, data: Prisma.BlogPostUpdateInput) {
        return this.prisma.blogPost.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.blogPost.delete({
            where: { id },
        });
    }
}
