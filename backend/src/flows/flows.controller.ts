import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Request,
} from '@nestjs/common';
import { FlowsService } from './flows.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Prisma } from '@prisma/client';

@Controller('flows')
@UseGuards(JwtAuthGuard)
export class FlowsController {
  constructor(private readonly flowsService: FlowsService) {}

  @Post()
  create(
    @Request() req: any,
    @Body() createFlowDto: Prisma.FlowCreateWithoutUserInput,
  ) {
    return this.flowsService.create(req.user.userId, createFlowDto);
  }

  @Get()
  findAll(@Request() req: any) {
    return this.flowsService.findAll(req.user.userId);
  }

  @Get(':id')
  findOne(@Request() req: any, @Param('id') id: string) {
    return this.flowsService.findOne(req.user.userId, id);
  }

  @Patch(':id')
  update(
    @Request() req: any,
    @Param('id') id: string,
    @Body() updateFlowDto: Prisma.FlowUpdateInput,
  ) {
    return this.flowsService.update(req.user.userId, id, updateFlowDto);
  }

  @Delete(':id')
  remove(@Request() req: any, @Param('id') id: string) {
    return this.flowsService.remove(req.user.userId, id);
  }
}
