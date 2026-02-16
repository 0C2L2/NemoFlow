import { Module } from '@nestjs/common';
import { BlogService } from './blog.service';
import { BlogController } from './blog.controller';
import { AdminBlogController } from './admin-blog.controller';
import { PartnerService } from './partner.service';
import { PartnerController } from './partner.controller';
import { AdminPartnerController } from './admin-partner.controller';
import { TeamService } from './team.service';
import { TeamController } from './team.controller';
import { AdminTeamController } from './admin-team.controller';
import { FaqService } from './faq.service';
import { FaqController } from './faq.controller';
import { AdminFaqController } from './admin-faq.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
    imports: [PrismaModule],
    controllers: [BlogController, AdminBlogController, PartnerController, AdminPartnerController, TeamController, AdminTeamController, FaqController, AdminFaqController],
    providers: [BlogService, PartnerService, TeamService, FaqService],
    exports: [BlogService, PartnerService, TeamService, FaqService],
})
export class ContentModule { }
