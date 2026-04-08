// components/Layout/templates/TemplateModal/constants.ts
import { Template, Task, Deal, Feedback, OnboardingTask, HelpRequest, Workflow, TeamMember, Resource } from './types';
import ProjectStarterKit from '../ProjectStarterKit';
import HelpRequestsProcess from '../HelpRequestsProcess';
import TeamSupport from '../TeamSupport';
import FeedbackIntakeTriage from '../FeedbackIntakeTriage';
import NewHireOnboarding from '../NewHireOnboarding';
import OneOnOneCoaching from '../OneOnOneCoaching';
import SalesDealTracking from '../SalesDealTracking';

export const TEMPLATES: Template[] = [
  { 
    id: 'project-starter-kit', 
    name: 'Project starter kit', 
    component: ProjectStarterKit,
    description: 'Kickstart your project with goals, team, and resources',
    icon: '🚀',
    category: 'Project Management'
  },
  { 
    id: 'help-requests-process', 
    name: 'Help requests process', 
    component: HelpRequestsProcess,
    description: 'Manage and track help requests efficiently',
    icon: '🆘',
    category: 'Support'
  },
  { 
    id: 'team-support', 
    name: 'Team support', 
    component: TeamSupport,
    description: 'Share resources and support your team',
    icon: '👥',
    category: 'Collaboration'
  },
  { 
    id: 'feedback-intake-triage', 
    name: 'Feedback intake and triage', 
    tracking:'tracking-tighter',
    component: FeedbackIntakeTriage,
    description: 'Collect and prioritize feedback',
    icon: '💬',
    category: 'Feedback'
  },
  { 
    id: 'new-hire-onboarding', 
    name: 'New hire onboarding', 
    component: NewHireOnboarding,
    description: 'Streamline the onboarding process',
    icon: '🎓',
    category: 'HR'
  },
  { 
    id: 'one-on-one-coaching', 
    name: '1-1 Coaching', 
    component: OneOnOneCoaching,
    description: 'Track coaching sessions and OKRs',
    icon: '🎯',
    category: 'Management'
  },
  { 
    id: 'sales-deal-tracking', 
    name: 'Sales deal tracking', 
    component: SalesDealTracking,
    description: 'Monitor and manage sales pipeline',
    icon: '💰',
    category: 'Sales'
  },
];

export const DEFAULT_TASKS: Task[] = [
  { id: 1, name: "Double check office supplies", status: "Not started", priority: 4, desc: "Move remaining stock", assignee: "@john", dueDate: "2024-01-15" },
  { id: 2, name: "Finalize seating chart", status: "In progress", priority: 3, desc: "Get approval", assignee: "@jane", dueDate: "2024-01-20" },
  { id: 3, name: "Print welcome banner", status: "Blocked", priority: 2, desc: "Design team issue", assignee: "@bob", dueDate: "2024-01-25" },
];

export const DEFAULT_FEEDBACKS: Feedback[] = [
  { id: '1', text: "Button is confusing", details: "The button says 'Confirm an...", type: "💬 Pain point", severity: "Low", submittedBy: "@user1", submittedAt: "2024-01-10" },
  { id: '2', text: "Colors are too similar", details: "The orange and yellow statu...", type: "🟢 Design note", severity: "Low", submittedBy: "@user2", submittedAt: "2024-01-11" },
  { id: '3', text: "Love the new update!", details: "It's made it so much easier f...", type: "💬 Praise", severity: "Low", submittedBy: "@user3", submittedAt: "2024-01-12" },
  { id: '4', text: "Link sharing doesn't work", details: "Link leads to 404 error when...", type: "🔥 Bug", severity: "High", submittedBy: "@user4", submittedAt: "2024-01-13" },
  { id: '5', text: "I use this every day!", details: "Can't wait for us to release t...", type: "💬 Praise", severity: "Low", submittedBy: "@user5", submittedAt: "2024-01-14" },
];

export const DEFAULT_ONBOARDING_TASKS: OnboardingTask[] = [
  { id: '1', task: "Setup coffee 1:1s", status: "pending", category: "Intro meetings", owner: "🏠", dueDate: "2024-01-15" },
  { id: '2', task: "Confirm preferred monitor", status: "done", category: "IT setup", owner: "🏠", dueDate: "2024-01-10" },
  { id: '3', task: "Take a badge photo", status: "pending", category: "Office setup", owner: "🏠", dueDate: "2024-01-16" },
  { id: '4', task: "Review remote work policy guide", status: "pending", category: "Paperwork", owner: "🏠", dueDate: "2024-01-17" },
  { id: '5', task: "Sign policy agreements", status: "pending", category: "Paperwork", owner: "🏠", dueDate: "2024-01-18" },
];

export const DEFAULT_DEALS: Deal[] = [
  { id: '1', name: "Tech Innovators", value: "$5,000", priority: 3, stage: "Evaluating", owner: "@sarah", closeDate: "2024-03-01" },
  { id: '2', name: "Modern Solutions", value: "$6,000", priority: 2, stage: "Evaluating", owner: "@mike", closeDate: "2024-03-15" },
  { id: '3', name: "Digital Ventures", value: "$8,000", priority: 2, stage: "Evaluating", owner: "@alex", closeDate: "2024-03-30" },
];

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  { id: '1', role: "Project manager", name: "@sarah", email: "sarah@example.com" },
  { id: '2', role: "Design lead", name: "@mike", email: "mike@example.com" },
  { id: '3', role: "Engineering lead", name: "@alex", email: "alex@example.com" },
];

export const DEFAULT_RESOURCES: Resource[] = [
  { id: '1', name: "Project brief (Google Doc)", url: "#", type: "doc" },
  { id: '2', name: "Design system (Figma)", url: "#", type: "link" },
  { id: '3', name: "Engineering roadmap (Linear)", url: "#", type: "link" },
];

export const DEFAULT_GOALS: string[] = [
  "Launch MVP by end of Q2",
  "Reduce response time by 40%",
  "Onboard 5 new team members",
];

export const DEFAULT_WORKFLOWS: Workflow[] = [
  { id: '1', title: "Item status notification", desc: "Automatically send a message when a status changes.", icon: "/Speaker.png", isActive: true },
  { id: '2', title: "Welcome message", desc: "Send a message when someone joins the channel.", icon: "/Present.png", isActive: false },
  { id: '3', title: "Daily standup reminder", desc: "Post a reminder in the channel every morning.", icon: "⏰", isActive: true },
];

export const DEFAULT_HELP_REQUESTS: HelpRequest[] = [
  {
    id: '1',
    title: "Teleporter only works halfway",
    priority: "High",
    priorityColor: "text-red-600",
    submittedBy: "[Redacted]",
    date: "2 years ago",
    details: "Person leaves ship but never arrives at destination",
    status: "Open"
  },
  {
    id: '2',
    title: "Deck 6 airlock randomly opens",
    priority: "Medium",
    priorityColor: "text-orange-500",
    submittedBy: "[Redacted]",
    date: "2 years ago",
    details: "Happens a couple times an hour",
    status: "In Progress"
  },
];