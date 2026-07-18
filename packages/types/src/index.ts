export interface OrganizationSummary {
  id: string;
  name: string;
  slug: string;
  plan: string;
}

export interface MeetingSummary {
  id: string;
  title: string;
  status: string;
  source: string;
}
