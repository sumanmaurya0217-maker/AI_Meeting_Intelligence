export const PERMISSION_MAP: Record<string, string[]> = {
  super_admin: ['*'],
  organization_owner: [
    'organization.read',
    'organization.write',
    'team.read',
    'team.write',
    'member.read',
    'member.write',
    'meeting.read',
    'meeting.write',
  ],
  admin: [
    'organization.read',
    'team.read',
    'team.write',
    'member.read',
    'member.write',
    'meeting.read',
    'meeting.write',
  ],
  sales_manager: [
    'organization.read',
    'team.read',
    'member.read',
    'meeting.read',
    'meeting.write',
  ],
  sales_representative: [
    'meeting.read',
    'meeting.write',
  ],
  viewer: ['meeting.read'],
};
