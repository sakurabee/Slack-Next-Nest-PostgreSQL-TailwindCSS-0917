type BaseSetting = {
  id: string;
  title: string;
  desc: string;
};

type CheckboxSetting = BaseSetting & {
  type: 'checkbox';
  options: {
    label: string;
    value: boolean;
  }[];
};

type RadioSetting = BaseSetting & {
  type: 'radio';
  options: {
    label: string;
    value: string;
  }[];
};

type InputSetting = BaseSetting & {
  type: 'input';
  placeholder?: string;
};
type SelectSetting = BaseSetting & {
  type: 'select';
  options: {
    value: string
  }[];
};

export type SettingItemType =
  | CheckboxSetting
  | RadioSetting
  | SelectSetting
  | InputSetting;

export type InfoBanner = {
  id : string ;
  text: string;
  linkText: string;
  linkHref: string;
};

export type AttachmentType = {
  intro : string ;
  title : string ;
  description : string ;
  overview : string;
}