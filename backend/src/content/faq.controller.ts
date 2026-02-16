import { Controller, Get, Query } from '@nestjs/common';
import { FaqService } from './faq.service';

@Controller('faq')
export class FaqController {
    constructor(private readonly faqService: FaqService) { }

    @Get()
    async findAll(@Query('category') category?: string) {
        const faqs = await this.faqService.findAll();
        if (category) {
            return faqs.filter(f => f.category === category);
        }
        return faqs;
    }
}
