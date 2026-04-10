export const TABS = ['Overview', 'Channels', 'Members'];

const dateLabels = ['Mar 25', 'Mar 27', 'Mar 29', 'Mar 31', 'Apr 2', 'Apr 4', 'Apr 6'];

export const activePeopleData = dateLabels.map((date, i) => ({
    date,
    'Monthly active people': i < 5 ? 0 : 1,
    'People who posted': 0,
}));

export const messagesData = dateLabels.map((date) => ({
    date,
    'Messages from members': 0,
}));

export const filesData = dateLabels.map((date) => ({
    date,
    'Files Uploaded': 0,
}));

export const channels = [
    { name: 'all-ymn', created: '2026-03-25', membership: 1, messages: 1, posted: 0, viewed: 1 },
    { name: 'new-channel', created: '2026-03-28', membership: 1, messages: 1, posted: 0, viewed: 1 },
    { name: 'social', created: '2026-03-25', membership: 1, messages: 1, posted: 0, viewed: 0 },
];
