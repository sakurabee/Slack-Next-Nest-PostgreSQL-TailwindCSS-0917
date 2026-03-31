// data/menuConfig.js

export const menuConfig = [
  {
    label: "Open channel details",
  },
  {
    label: "Summarize channel",
    key: "summarize",
    children: [
      { label: "Unreads" },
      { label: "Last 7 days" },
      { label: "Custom date range" },
    ],
  },
  { divider: true },
  {
    label: "Edit notifications",
    key: "notifications",
    subLabel: "Just mentions",
    children: [
      { label: "Notify you about...", header: true },
      {
        label: "All new posts",
        description: "Messages and threads you follow",
        icon: "🔔",
      },
      {
        label: "Just mentions",
        description: "@you, @channel, @here",
        icon: "✔️",
      },
      {
        label: "Mute and hide",
        description:
          "Only badge the channel when someone @mentions you",
        icon: "🔕",
      },
      { divider: true },
      { label: "Advanced options", icon: "⚙️" },
      { label: "Edit default preferences" },
    ],
  },
  { label: "Star channel" },
  { label: "Move channel" },
  { divider: true },
  { label: "Add template to channel" },
  { label: "Add a workflow" },
  { label: "Edit settings" },
  { divider: true },
  {
    label: "Copy",
    key: "copy",
    children: [
      { label: "Copy name" },
      { label: "Copy link" },
      { label: "Copy huddle link" },
      { label: "Copy channel email address" },
    ],
  },
  { label: "Search in channel" },
  { divider: true },
  { label: "🔗 Open in split view" },
  { divider: true },
  { label: "Leave channel", danger: true },
];