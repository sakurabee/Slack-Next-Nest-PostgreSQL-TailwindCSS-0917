export type PermissionsTab = 'settings' | 'permissions' | 'authentication' | 'attachments';

// Re-export from settingsTypes so consumers only import from one place
export type { SettingItemType, InfoBanner, AttachmentType } from '@/types/settingsTypes';
