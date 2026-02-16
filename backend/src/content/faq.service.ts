import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class FaqService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.faqItem.findMany({
            orderBy: { order: 'asc' },
        });
    }

    async findOne(id: string) {
        const faq = await this.prisma.faqItem.findUnique({ where: { id } });
        if (!faq) throw new NotFoundException('FAQ item not found');
        return faq;
    }

    async create(data: Prisma.FaqItemCreateInput) {
        return this.prisma.faqItem.create({ data });
    }

    async update(id: string, data: Prisma.FaqItemUpdateInput) {
        return this.prisma.faqItem.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.faqItem.delete({
            where: { id },
        });
    }
}
