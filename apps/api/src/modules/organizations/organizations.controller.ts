import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { Permissions } from '../auth/decorators/permissions.decorator';
import { Roles } from '../auth/decorators/roles.decorator';
import { PermissionGuard } from '../auth/guards/permission.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { AcceptInvitationDto } from './dto/accept-invitation.dto';
import { CreateTeamDto } from './dto/create-team.dto';
import { InviteMemberDto } from './dto/invite-member.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';
import { OrganizationsService } from './organizations.service';

@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin', 'sales_manager')
  @Permissions('organization.read')
  @Get()
  getOrganizations() {
    return this.organizationsService.findAll();
  }

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin', 'sales_manager')
  @Permissions('organization.read')
  @Get(':id')
  getOrganization(@Param('id') id: string) {
    return this.organizationsService.findOne(id);
  }

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin')
  @Permissions('team.write')
  @Post(':id/teams')
  createTeam(@Param('id') id: string, @Body() body: CreateTeamDto) {
    return this.organizationsService.createTeam(id, body.name);
  }

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin')
  @Permissions('member.write')
  @Post(':id/invitations')
  inviteMember(@Param('id') id: string, @Body() body: InviteMemberDto) {
    return this.organizationsService.inviteMember(id, body);
  }

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin', 'sales_manager', 'sales_representative')
  @Permissions('member.read')
  @Get(':id/members')
  listMembers(@Param('id') id: string) {
    return this.organizationsService.listMembers(id);
  }

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin')
  @Permissions('member.write')
  @Patch(':id/members/:userId/role')
  updateMemberRole(@Param('id') id: string, @Param('userId') userId: string, @Body() body: UpdateMemberRoleDto) {
    return this.organizationsService.updateMemberRole(id, userId, body.role);
  }

  @UseGuards(RolesGuard, PermissionGuard)
  @Roles('organization_owner', 'admin', 'sales_manager', 'sales_representative')
  @Permissions('member.write')
  @Post('invitations/accept')
  acceptInvitation(@Request() req: { user?: { sub?: string } }, @Body() body: AcceptInvitationDto) {
    return this.organizationsService.acceptInvitation(body.invitationId, req.user?.sub || '');
  }
}
