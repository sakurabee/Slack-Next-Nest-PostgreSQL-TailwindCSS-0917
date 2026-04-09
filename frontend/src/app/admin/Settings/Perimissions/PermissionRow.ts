import {  AttachmentType, InfoBanner, SettingItemType } from "../../../../types/settingsTypes";

export const settingsRows: SettingItemType[] = [
  {
    id: 'email-domain',
    title: 'Allow people with approved email domains to join this workspace',
    desc: 'Along with email invitations, people can also securely join your workspace if their email address matches an approved domain. People with approved domains will generate a link when they sign into Slack, that will confirm their email address and allow them to join your workspace.',
    type: 'checkbox',
    options: [{ label: 'Let people with approved email addresses join this workspace', value: true }],
  },
  {
    id: 'language',
    title: 'Workspace Language',
    desc: 'Set the language for your workspace. This affects system notifications, Slackbot messages, and sign-up emails. Your workspace language is currently set to: English (US)',
    type: 'select',
    options: [
      { value: 'English(US)' },
      { value: 'Japanese' },
      { value: 'English(UE)' },
    ],
  },
  {
    id: 'workspace-name',
    title: 'Workspace Name & URL',
    desc: 'Change the name...',
    type: 'input',
    placeholder: 'Enter workspace name...',
  },
  {
    id: 'guideline',
    title: 'Display Name Guidelines',
    desc: 'Explain the guidelines you want members to follow when they set their display names.',
    type: 'radio',
    options: [
      { label: "Default Guidelines", value: 'default' },
      { label: "Custom Guidelines", value: 'custom' },
    ],
  },
  {
    id: 'display',
    title: 'Name Display',
    desc: 'If you’d like, Slack can show your members’ full names instead of their shorter display names.',
    type: 'checkbox',
    options: [{ label: 'Let people with approved email addresses join this workspace', value: true }],
  },
  {
    id: 'emaildisplay',
    title: 'Email Display',
    desc: 'Choose whether to display members’ email addresses in their Slack profiles.',
    type: 'radio',
    options: [
      { label: "No one", value: 'none' },
      { label: "Members and guests of JP", value: 'jp' },
      { label: "Members and guests of JP, plus people from external organizations you’re connected to", value: 'both' },
    ],
  },
  {
    id: 'pronouns',
    title: 'Pronouns Display',
    desc: "Choose whether to display members' pronouns (ex: they/them/theirs) in their Slack profiles.",
    type: 'checkbox',
    options: [{ label: 'Show pronouns on profiles', value: true }],
  },
  {
    id: 'Attach a GIF',
    title: 'Attach a GIF',
    desc: "Choose whether members can use GIFs (powered by Tenor) in their messages.This feature is powered by Tenor, a third-party service. Review additional terms",
    type: 'checkbox',
    options: [{ label: 'Enable the GIF picker', value: true }],
  },
  {
    id: 'Prompt Users to Add Alt Text',
    title: 'Prompt Users to Add Alt Text',
    desc: 'Choose whether users will automatically be prompted to add alt text to images',
    type: 'radio',
    options: [
      { label: "Always prompt users to add alt text when attaching images", value: 'always' },
      { label: "Respect user-level preferences for alt text reminders", value: 'remain' },
    ],
  },
  {
    id: 'Do Not Disturb',
    title: 'Do Not Disturb',
    desc: "Set default Do Not Disturb hours for members of your workspace.",
    type: 'checkbox',
    options: [{ label: 'Automatically disable notifications from:', value: true }],
  },
  {
    id: 'Channel Join & Leave Messages',
    title: 'Channel Join & Leave Messages',
    desc: "If you’d like, Slack can let the channel know whenever someone joins or leaves.",
    type: 'checkbox',
    options: [{ label: 'Show a message when people join or leave channels', value: true }],
  },
  {
    id: 'Export workflows',
    title: 'Export workflows',
    desc: "Allow exports of workflow blueprints as JSON files",
    type: 'checkbox',
    options: [{ label: 'Workflow Managers can export workflows', value: true }],
  },
  {
    id: 'Notify of new users',
    title: 'Notify of new users',
    desc: "Choose whether your members are notified when new people join the team",
    type: 'checkbox',
    options: [{ label: 'Notify everyone when a new teammate joins', value: true }],
  },
  {
    id: 'Canvases',
    title: 'Canvases',
    desc: "By default, Slack allows canvas editors to access canvas version history and restore prior versions of a canvas.",
    type: 'checkbox',
    options: [{ label: 'Show canvas version history and allow restoration', value: true }],
  },
  {
    id: 'Canvas printing',
    title: 'Canvas printing',
    desc: "Allow people to print canvases they have access to",
    type: 'checkbox',
    options: [{ label: 'Anyone with view or edit access to a canvas can print it.', value: true }],
  },
  {
    id: 'Canvas Update Messages',
    title: 'Canvas Update Messages',
    desc: "By default, canvas update messages are sent to channel.",
    type: 'checkbox',
    options: [{ label: 'Disable canvas update messages', value: true }],
  },
  {
    id: 'Mobile Usage',
    title: 'Mobile Usage',
    desc: "Choose whether members are prompted to use the Slack mobile app.",
    type: 'checkbox',
    options: [{ label: 'Prompt members to get the Slack mobile app', value: true }],
  },
  {
    id: 'Data retention',
    title: 'Data retention',
    desc: 'Data retention Choose to automatically delete data from your workspace after a set amount of time. Edits made to the original message aren’t saved. This setting will only apply to messages from people in your org. Learn more',
    type: 'select',
    options: [
      { value: 'keep for 1 year, while Slack Connect messages will be kept permanently' },
      { value: 'keep for 90 days, including messages in Slack Connect channel' },
    ],
  },
  {
    id: 'File history',
    title: 'File history',
    desc: 'On the free version of Slack, files older than a year are deleted. This affects all uploaded files, including images, docs, audio clips, video clips and more. You can change this policy to delete files after 90 days, or upgrade to a paid plan for unlimited or custom retention settings.',
    type: 'select',
    options: [
      { value: 'keep for 1 year, while files shared in Slack Connect channels will be kept permanently' },
      { value: 'keep for 90 days, including files shared in Slack Connect channel' },
    ],
  },
  {
    id: 'Canvas and list history',
    title: 'Canvas and list history',
    desc: 'On the free version of Slack, canvases and lists older than a year are deleted. You can change this policy to delete canvases and lists after 90 days, or upgrade to a paid plan for unlimited or custom retention settings.',
    type: 'select',
    options: [
      { value: 'keep canvases and lists for 1year , while those shared in slack connect channels will be kept permanently' },
      { value: 'keep canvases and lists for 90days , including those shared in slack connect channels' },
    ],
  },
];
export const permissionsRows: SettingItemType[] = [
  {
    id: 'Messaging',
    title: 'Set a warning when using @everyone, @channel, and @here.',
    desc: 'Along with email invitations, people can also securely join your workspace if their email address matches an approved domain. People with approved domains will generate a link when they sign into Slack, that will confirm their email address and allow them to join your workspace.',
    type: 'select',
    options: [
      { value: 'Always(default)' },
      { value: 'The first time each day' },
      { value: 'Once' },
      { value: 'Never' },
    ],
  },
  {
    id: 'Invitations',
    title: 'Invitations',
    desc: 'By default, any member can invite new people to your workspace. If you’d like, you can change this so invitations require admin approval.',
    type: 'checkbox',
    options: [{ label: 'Require admin approval', value: true }],
  },
  {
    id: 'Slack Connect Discoverability',
    title: 'Slack Connect Discoverability',
    desc: 'Choose who can see members’ names and that they use Slack before connecting. Learn morePeople with their email address',
    type: 'radio',
    options: [
      { label: "People with their email address", value: 'default' },
      { label: "No one", value: 'custom' },
    ],
  },
  {
    id: 'Slack Connect for direct messages',
    title: 'Slack Connect for direct messages',
    desc: 'Allow Members of your organization to start DMs with people from external organizations not already connected to JP. Learn more',
    type: 'radio',
    options: [
      { label: 'Everyone, except guests (default)', value: "defalut" },
      { label: 'Workspace Admins or Owners', value: "admin" },
      { label: 'Workspace Admins or Owners, as well as…', value: "" },
      { label: 'Workspace Owners only', value: "" },
    ],
  },
  {
    id: 'Workspace Analytics',
    title: 'Workspace Analytics',
    desc: 'Choose who can view the Analytics page.',
    type: 'select',
    options: [
      { value: 'Everyone , except guests (default)' },
      { value: 'Workspace Owner and Admins only' },
    ],
  },
  {
    id: 'Automated messages',
    title: 'Automated messages',
    desc: 'Choose if your workspace allows automated messages to be sent in response to keywords or phrases.',
    type: 'checkbox',
    options: [{ label: 'Allow automated messages', value: true }],
  },
  {
    id: 'Publish workflows',
    title: 'Publish workflows',
    desc: 'Choose who can create and publish workflows for your team. Learn',
    type: 'select',
    options: [
      { value: 'Everyone, except guests (default)' },
      { value: 'Any owner or admin' },
      { value: 'Certain people and groups' },
    ],
  },
  {
    id: 'Start workflows with webhooks',
    title: 'Start workflows with webhooks',
    desc: 'Allow legacy workflows to start with a webhook. You can manage triggers for the new versions of workflows here.',
    type: 'checkbox',
    options: [{ label: 'Workflow Builder users can use webhooks', value: true }],
  },
  {
    id: 'Download workflow form responses',
    title: 'Download workflow form responses',
    desc: 'Allow downloads of workflow form responses.',
    type: 'checkbox',
    options: [{ label: 'Workflow Builder users can download form responses', value: true }],
  },
  {
    id: 'Workflow Builder steps from apps (legacy)',
    title: 'Workflow Builder steps from apps (legacy)',
    desc: 'Allow steps from third-party apps in legacy workflows. Third-party app steps are managed differently for the new version of workflows. Learn more in our Help Center.',
    type: 'checkbox',
    options: [{ label: 'Show steps from apps installed on this workspace in Workflow Builder', value: true }],
  },

];

export const AuthenticationRow: InfoBanner[] = [
  {
    id : "authentication" ,
    text: "Authentication configuration has moved to a ",
    linkText : "new page",
    linkHref : "/admin/sso-authentication"
  },
  {
    id : "security" ,
    text: "Security settings have moved to a ",
    linkText : "new page",
    linkHref : "/admin/security"
  }
]

export const Attachments: AttachmentType = {
  intro  : "Slack will automatically display previews for links when possible." ,
  title : "Blocked previews" ,
  description : "To block previews from a specific link or domain for your entire workspace, click the  to the left of the preview inside Slack. You’ll then have an option to block all previews from that domain.",
  overview : "Once a domain is blocked, you’ll see it listed here." 
}
  