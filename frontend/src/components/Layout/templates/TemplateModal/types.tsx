// components/Layout/templates/TemplateModal/types.ts
export interface TemplateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: () => void;
  channelName?: string;
  channelId?: string;
}

export interface TabProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  onDescriptionChange?: (description: string) => void;
  channelId?: string;
}

export interface Task {
  id: number;
  name: string;
  status: string;
  priority: number;
  desc: string;
  assignee?: string;
  dueDate?: string;
}

export interface Deal {
  id: string;
  name: string;
  value: string;
  priority: number;
  stage: string;
  owner?: string;
  closeDate?: string;
}

export interface Feedback {
  id: string;
  text: string;
  details: string;
  type: string;
  severity: string;
  submittedBy?: string;
  submittedAt?: string;
}

export interface OnboardingTask {
  id: string;
  task: string;
  status: string;
  category: string;
  owner: string;
  dueDate?: string;
}

export interface HelpRequest {
  id: string;
  title: string;
  priority: string;
  priorityColor: string;
  submittedBy: string;
  date: string;
  details: string;
  status?: string;
}

export interface Workflow {
  id: string;
  title: string;
  desc: string;
  icon: string;
  isActive?: boolean;
  trigger?: string;
  action?: string;
}

export interface TeamMember {
  id: string;
  role: string;
  name: string;
  email?: string;
  avatar?: string;
}

export interface Resource {
  id: string;
  name: string;
  url?: string;
  type?: 'doc' | 'link' | 'file';
}

export interface Template {
  id: string;
  name: string;
  component: React.ComponentType<TabProps>;
  description?: string;
  icon?: string;
  tracking?:string;
  category?: string;
}