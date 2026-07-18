import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../common/prisma.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  private async issueTokens(userId: string, organizationId: string, role: string) {
    const accessToken = await this.jwtService.signAsync({ sub: userId, email: '', organizationId, role }, { expiresIn: '15m' });
    const refreshToken = await this.jwtService.signAsync({ sub: userId, type: 'refresh' }, { expiresIn: '7d' });

    await this.prisma.refreshToken.create({
      data: {
        tokenHash: refreshToken,
        userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return { accessToken, refreshToken };
  }

  async register(payload: { email: string; password: string; firstName?: string; lastName?: string; organizationName: string }) {
    const existing = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (existing) {
      throw new UnauthorizedException('User already exists');
    }

    const passwordHash = await bcrypt.hash(payload.password, 10);

    const organization = await this.prisma.organization.create({
      data: {
        name: payload.organizationName,
        slug: payload.organizationName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      },
    });

    const user = await this.prisma.user.create({
      data: {
        organizationId: organization.id,
        email: payload.email,
        passwordHash,
        firstName: payload.firstName,
        lastName: payload.lastName || '',
        role: 'organization_owner',
        isEmailVerified: true,
      },
    });

    const tokens = await this.issueTokens(user.id, organization.id, user.role);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      organization: {
        id: organization.id,
        name: organization.name,
        slug: organization.slug,
      },
      ...tokens,
    };
  }

  async login(payload: { email: string; password: string }) {
    const user = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (!user?.passwordHash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const valid = await bcrypt.compare(payload.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const tokens = await this.issueTokens(user.id, user.organizationId, user.role);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      ...tokens,
    };
  }

  async logout(userId?: string) {
    if (!userId) {
      return { success: true };
    }

    await this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });

    return { success: true };
  }

  async refresh(refreshToken: string) {
    const token = await this.prisma.refreshToken.findFirst({
      where: { tokenHash: refreshToken, revokedAt: null, expiresAt: { gt: new Date() } },
    });

    if (!token) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const user = await this.prisma.user.findUnique({ where: { id: token.userId } });
    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    await this.prisma.refreshToken.update({
      where: { id: token.id },
      data: { revokedAt: new Date() },
    });

    const tokens = await this.issueTokens(user.id, user.organizationId, user.role);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
      ...tokens,
    };
  }
}
