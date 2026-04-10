export type DeprecationKey = 'classic-apps' | 'legacy-bot' | 'files-upload';

export type DeprecationItem = {
  value: DeprecationKey;
  label: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  dateAnnounced: string;
  deprecationDate: string;
  announcementHref?: string;
};

export type ImpactedApp = {
  id: string;
  name: string;
  collaborators: string;
  lastUsedOn: string;
};
