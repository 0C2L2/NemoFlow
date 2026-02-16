import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PartnerService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.partner.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: string) {
        const partner = await this.prisma.partner.findUnique({ where: { id } });
        if (!partner) throw new NotFoundException('Partner not found');
        return partner;
    }

    async create(data: Prisma.PartnerCreateInput) {
        return this.prisma.partner.create({ data });
    }

    async update(id: string, data: Prisma.PartnerUpdateInput) {
        return this.prisma.partner.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.partner.delete({
            where: { id },
        });
    }
}
