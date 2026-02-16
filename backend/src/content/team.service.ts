import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class TeamService {
    constructor(private prisma: PrismaService) { }

    async findAll() {
        return this.prisma.teamMember.findMany({
            orderBy: { createdAt: 'asc' }, // Often want team ordered by creation or specific order
        });
    }

    async findOne(id: string) {
        const member = await this.prisma.teamMember.findUnique({ where: { id } });
        if (!member) throw new NotFoundException('Team member not found');
        return member;
    }

    async create(data: Prisma.TeamMemberCreateInput) {
        return this.prisma.teamMember.create({ data });
    }

    async update(id: string, data: Prisma.TeamMemberUpdateInput) {
        return this.prisma.teamMember.update({
            where: { id },
            data,
        });
    }

    async delete(id: string) {
        return this.prisma.teamMember.delete({
            where: { id },
        });
    }
}
