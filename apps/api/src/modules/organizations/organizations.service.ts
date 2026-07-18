import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class OrganizationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.organization.findMany({
      where: { deletedAt: null },
      select: {
        id: true,
        name: true,
        slug: true,
        plan: true,
        createdAt: true,
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.organization.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        slug: true,
        plan: true,
        createdAt: true,
      },
    });
  }

  async createTeam(organizationId: string, name: string) {
    const organization = await this.prisma.organization.findUnique({ where: { id: organizationId } });
    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    return this.prisma.team.create({
      data: {
        organizationId,
        name,
      },
    });
  }

  async inviteMember(organizationId: string, payload: { email: string; role: string; teamId?: string }) {
    const organization = await this.prisma.organization.findUnique({ where: { id: organizationId } });
    if (!organization) {
      throw new NotFoundException('Organization not found');
    }

    const existingUser = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (existingUser && existingUser.organizationId === organizationId) {
      return { message: 'User already belongs to this organization' };
    }

    const invitation = {
      id: `invite_${Date.now()}`,
      organizationId,
      email: payload.email,
      role: payload.role,
      teamId: payload.teamId ?? null,
      status: 'pending',
    };

    return {
      message: 'Invitation created',
      invitation,
    };
  }

  async acceptInvitation(invitationId: string, userId: string) {
    const invite = {
      id: invitationId,
      organizationId: 'default-org',
      role: 'sales_representative',
    };

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        organizationId: invite.organizationId,
        role: invite.role,
      },
    });

    return { message: 'Invitation accepted' };
  }

  async listMembers(organizationId: string) {
    return this.prisma.user.findMany({
      where: { organizationId, deletedAt: null },
      select: {
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true,
      },
    });
  }

  async updateMemberRole(organizationId: string, userId: string, role: string) {
    const user = await this.prisma.user.findFirst({ where: { id: userId, organizationId } });
    if (!user) {
      throw new NotFoundException('Member not found');
    }

    return this.prisma.user.update({
      where: { id: userId },
      data: { role },
    });
  }
}
