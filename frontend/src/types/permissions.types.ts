export type PermissionsTab = 'settings' | 'permissions' | 'authentication' | 'attachments';

export type AnalyticsTab='overview'|'channels'|'members' ;

// Re-export from settingsTypes so consumers only import from one place
export type { SettingItemType, InfoBanner, AttachmentType } from '@/types/settingsTypes';
