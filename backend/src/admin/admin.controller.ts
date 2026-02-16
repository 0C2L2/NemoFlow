import { Controller, Get, Patch, Delete, Param, Body, Query, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole, UserStatus } from '@prisma/client';

@Controller('admin')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(private readonly adminService: AdminService) { }

  @Get('users')
  async getAllUsers(@Query('q') search?: string) {
    return this.adminService.getAllUsers(search);
  }

  @Get('users/:id')
  async getUserDetails(@Param('id') id: string) {
    return this.adminService.getUserDetails(id);
  }

  @Get('stats')
  async getGlobalStats() {
    return this.adminService.getStats();
  }

  @Patch('users/:id/status')
  async updateUserStatus(
    @Param('id') id: string,
    @Body('status') status: UserStatus,
  ) {
    return this.adminService.updateUserStatus(id, status);
  }

  @Get('stats')
  async getStats() {
    return this.adminService.getStats();
  }

  // --- Flows ---
  @Get('flows')
  async getAllFlows() {
    return this.adminService.getAllFlows();
  }

  @Delete('flows/:id')
  async deleteFlow(@Param('id') id: string) {
    return this.adminService.deleteFlow(id);
  }

  // --- Activity ---
  @Get('activity')
  async getAllActivity() {
    return this.adminService.getAllActivity();
  }

  // --- Social ---
  @Get('social')
  async getAllSocialAccounts() {
    return this.adminService.getAllSocialAccounts();
  }

  // --- Posts ---
  @Get('posts')
  async getAllPosts() {
    return this.adminService.getAllPosts();
  }

  @Delete('posts/:id')
  async deletePost(@Param('id') id: string) {
    return this.adminService.deletePost(id);
  }

  // --- Comments ---
  @Get('comments')
  async getAllComments() {
    return this.adminService.getAllComments();
  }

  @Delete('comments/:id')
  async deleteComment(@Param('id') id: string) {
    return this.adminService.deleteComment(id);
  }

  // --- Insights ---
  @Get('insights')
  async getAllInsights() {
    return this.adminService.getAllInsights();
  }

  // --- Competitors ---
  @Get('competitors')
  async getAllCompetitors() {
    return this.adminService.getAllCompetitors();
  }

  @Delete('competitors/:id')
  async deleteCompetitor(@Param('id') id: string) {
    return this.adminService.deleteCompetitor(id);
  }
}
