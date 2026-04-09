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

export type SettingItemType =
  | CheckboxSetting
  | RadioSetting
  | InputSetting;
