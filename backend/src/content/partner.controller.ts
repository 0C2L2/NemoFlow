import { Controller, Get } from '@nestjs/common';
import { PartnerService } from './partner.service';

@Controller('partners')
export class PartnerController {
    constructor(private readonly partnerService: PartnerService) { }

    @Get()
    findAll() {
        return this.partnerService.findAll();
    }
}
