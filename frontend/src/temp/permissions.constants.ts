import type { PermissionsTab } from '../types/permissions.types';
import type { SettingItemType, InfoBanner, AttachmentType } from '../types/permissions.types';

export const PERMISSIONS_TABS: { label: string; value: PermissionsTab }[] = [
  { label: 'Settings',       value: 'settings'       },
  { label: 'Permissions',    value: 'permissions'    },
  { label: 'Authentication', value: 'authentication' },
  { label: 'Attachments',    value: 'attachments'    },
];

export const settingsRows: SettingItemType[] = [
  {
    id: 'email-domain',
    title: 'Allow people with approved email domains to join this workspace',
    desc: 'Along with email invitations, people can also securely join your workspace if their email address matches an approved domain.',
    type: 'checkbox',
    options: [{ label: 'Let people with approved email addresses join this workspace', value: true }],
  },
  {
    id: 'language',
    title: 'Workspace Language',
    desc: 'Set the language for your workspace. This affects system notifications, Slackbot messages, and sign-up emails.',
    type: 'select',
    options: [{ value: 'English(US)' }, { value: 'Japanese' }, { value: 'English(UE)' }],
  },
  {
    id: 'workspace-name',
    title: 'Workspace Name & URL',
    desc: 'Change the name and URL of your workspace.',
    type: 'input',
    placeholder: 'Enter workspace name...',
  },
  {
    id: 'guideline',
    title: 'Display Name Guidelines',
    desc: 'Explain the guidelines you want members to follow when they set their display names.',
    type: 'radio',
    options: [
      { label: 'Default Guidelines', value: 'default' },
      { label: 'Custom Guidelines',  value: 'custom'  },
    ],
  },
  {
    id: 'display',
    title: 'Name Display',
    desc: "If you'd like, Slack can show your members' full names instead of their shorter display names.",
    type: 'checkbox',
    options: [{ label: 'Show full names instead of display names', value: true }],
  },
  {
    id: 'emaildisplay',
    title: 'Email Display',
    desc: "Choose whether to display members' email addresses in their Slack profiles.",
    type: 'radio',
    options: [
      { label: 'No one',                                                                                    value: 'none' },
      { label: 'Members and guests of JP',                                                                  value: 'jp'   },
      { label: "Members and guests of JP, plus people from external organizations you're connected to",     value: 'both' },
    ],
  },
  {
    id: 'pronouns',
    title: 'Pronouns Display',
    desc: "Choose whether to display members' pronouns in their Slack profiles.",
    type: 'checkbox',
    options: [{ label: 'Show pronouns on profiles', value: true }],
  },
  {
    id: 'gif',
    title: 'Attach a GIF',
    desc: 'Choose whether members can use GIFs (powered by Tenor) in their messages.',
    type: 'checkbox',
    options: [{ label: 'Enable the GIF picker', value: true }],
  },
  {
    id: 'alt-text',
    title: 'Prompt Users to Add Alt Text',
    desc: 'Choose whether users will automatically be prompted to add alt text to images.',
    type: 'radio',
    options: [
      { label: 'Always prompt users to add alt text when attaching images', value: 'always' },
      { label: 'Respect user-level preferences for alt text reminders',     value: 'remain' },
    ],
  },
  {
    id: 'dnd',
    title: 'Do Not Disturb',
    desc: 'Set default Do Not Disturb hours for members of your workspace.',
    type: 'checkbox',
    options: [{ label: 'Automatically disable notifications', value: true }],
  },
  {
    id: 'channel-messages',
    title: 'Channel Join & Leave Messages',
    desc: "If you'd like, Slack can let the channel know whenever someone joins or leaves.",
    type: 'checkbox',
    options: [{ label: 'Show a message when people join or leave channels', value: true }],
  },
  {
    id: 'export-workflows',
    title: 'Export workflows',
    desc: 'Allow exports of workflow blueprints as JSON files.',
    type: 'checkbox',
    options: [{ label: 'Workflow Managers can export workflows', value: true }],
  },
  {
    id: 'notify-new-users',
    title: 'Notify of new users',
    desc: 'Choose whether your members are notified when new people join the team.',
    type: 'checkbox',
    options: [{ label: 'Notify everyone when a new teammate joins', value: true }],
  },
  {
    id: 'canvases',
    title: 'Canvases',
    desc: 'By default, Slack allows canvas editors to access canvas version history and restore prior versions.',
    type: 'checkbox',
    options: [{ label: 'Show canvas version history and allow restoration', value: true }],
  },
  {
    id: 'canvas-printing',
    title: 'Canvas printing',
    desc: 'Allow people to print canvases they have access to.',
    type: 'checkbox',
    options: [{ label: 'Anyone with view or edit access to a canvas can print it.', value: true }],
  },
  {
    id: 'canvas-update-messages',
    title: 'Canvas Update Messages',
    desc: 'By default, canvas update messages are sent to channel.',
    type: 'checkbox',
    options: [{ label: 'Disable canvas update messages', value: true }],
  },
  {
    id: 'mobile-usage',
    title: 'Mobile Usage',
    desc: 'Choose whether members are prompted to use the Slack mobile app.',
    type: 'checkbox',
    options: [{ label: 'Prompt members to get the Slack mobile app', value: true }],
  },
  {
    id: 'data-retention',
    title: 'Data retention',
    desc: 'Choose to automatically delete data from your workspace after a set amount of time.',
    type: 'select',
    options: [
      { value: 'Keep for 1 year' },
      { value: 'Keep for 90 days' },
    ],
  },
  {
    id: 'file-history',
    title: 'File history',
    desc: 'On the free version of Slack, files older than a year are deleted.',
    type: 'select',
    options: [
      { value: 'Keep for 1 year' },
      { value: 'Keep for 90 days' },
    ],
  },
  {
    id: 'canvas-history',
    title: 'Canvas and list history',
    desc: 'On the free version of Slack, canvases and lists older than a year are deleted.',
    type: 'select',
    options: [
      { value: 'Keep for 1 year' },
      { value: 'Keep for 90 days' },
    ],
  },
];

export const permissionsRows: SettingItemType[] = [
  {
    id: 'messaging',
    title: 'Set a warning when using @everyone, @channel, and @here.',
    desc: 'Control how often members see a warning before sending large channel notifications.',
    type: 'select',
    options: [
      { value: 'Always (default)' },
      { value: 'The first time each day' },
      { value: 'Once' },
      { value: 'Never' },
    ],
  },
  {
    id: 'invitations',
    title: 'Invitations',
    desc: "By default, any member can invite new people to your workspace. If you'd like, you can change this so invitations require admin approval.",
    type: 'checkbox',
    options: [{ label: 'Require admin approval', value: true }],
  },
  {
    id: 'slack-connect-discoverability',
    title: 'Slack Connect Discoverability',
    desc: "Choose who can see members' names and that they use Slack before connecting.",
    type: 'radio',
    options: [
      { label: 'People with their email address', value: 'email' },
      { label: 'No one',                          value: 'none'  },
    ],
  },
  {
    id: 'slack-connect-dms',
    title: 'Slack Connect for direct messages',
    desc: 'Allow Members of your organization to start DMs with people from external organizations.',
    type: 'radio',
    options: [
      { label: 'Everyone, except guests (default)', value: 'default' },
      { label: 'Workspace Admins or Owners',        value: 'admin'   },
      { label: 'Workspace Owners only',             value: 'owners'  },
    ],
  },
  {
    id: 'workspace-analytics',
    title: 'Workspace Analytics',
    desc: 'Choose who can view the Analytics page.',
    type: 'select',
    options: [
      { value: 'Everyone, except guests (default)' },
      { value: 'Workspace Owners and Admins only'  },
    ],
  },
  {
    id: 'automated-messages',
    title: 'Automated messages',
    desc: 'Choose if your workspace allows automated messages to be sent in response to keywords or phrases.',
    type: 'checkbox',
    options: [{ label: 'Allow automated messages', value: true }],
  },
  {
    id: 'publish-workflows',
    title: 'Publish workflows',
    desc: 'Choose who can create and publish workflows for your team.',
    type: 'select',
    options: [
      { value: 'Everyone, except guests (default)' },
      { value: 'Any owner or admin'                },
      { value: 'Certain people and groups'         },
    ],
  },
  {
    id: 'webhook-workflows',
    title: 'Start workflows with webhooks',
    desc: 'Allow legacy workflows to start with a webhook.',
    type: 'checkbox',
    options: [{ label: 'Workflow Builder users can use webhooks', value: true }],
  },
  {
    id: 'download-workflow-responses',
    title: 'Download workflow form responses',
    desc: 'Allow downloads of workflow form responses.',
    type: 'checkbox',
    options: [{ label: 'Workflow Builder users can download form responses', value: true }],
  },
  {
    id: 'workflow-app-steps',
    title: 'Workflow Builder steps from apps (legacy)',
    desc: 'Allow steps from third-party apps in legacy workflows.',
    type: 'checkbox',
    options: [{ label: 'Show steps from apps installed on this workspace in Workflow Builder', value: true }],
  },
];

export const authenticationRows: InfoBanner[] = [
  {
    id:       'authentication',
    text:     'Authentication configuration has moved to a ',
    linkText: 'new page',
    linkHref: '/admin/sso-authentication',
  },
  {
    id:       'security',
    text:     'Security settings have moved to a ',
    linkText: 'new page',
    linkHref: '/admin/security',
  },
];

export const attachmentsData: AttachmentType = {
  intro:       'Slack will automatically display previews for links when possible.',
  title:       'Blocked previews',
  description: 'To block previews from a specific link or domain for your entire workspace, click the icon to the left of the preview inside Slack.',
  overview:    "Once a domain is blocked, you'll see it listed here.",
};
