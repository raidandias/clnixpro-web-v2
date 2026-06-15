export const channels = [
  {
    id: 'general-conversations-channel',
    name: 'General Conversations',
    public: true,
    unread: true,
    selected: false,
  },
  {
    id: 'engineering-corner-channel',
    name: 'Engineering Corner',
    public: true,
    unread: false,
    selected: false,
  },
  {
    id: 'developer-team-channel',
    name: 'Developer Team',
    public: true,
    unread: false,
    selected: false,
  },
  {
    id: 'team-strategy-channel',
    name: 'Team Strategy',
    public: false,
    unread: true,
    selected: false,
  },
  {
    id: 'team-expenses-channel',
    name: 'Team Expenses',
    public: false,
    unread: false,
    selected: false,
  },
];

export const conversations = [
  {
    id: 'dm-1',
    unread: true,
    users: [
      {
        id: '1',
        firstName: 'Josh',
        lastName: 'Meyers',
        online: true,
      },
    ],
    messages: [
      {
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
        },
        message: 'Hey, how are you?',
        unread: true,
      },
      {
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
        },
        message: 'I was thinking about the new design.',
        unread: true,
      },
      {
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
        },
        message: 'Did you have time to check it?',
        unread: true,
      },
    ],
  },
  {
    id: 'dm-2',
    unread: false,
    users: [
      {
        id: '2',
        firstName: 'Kendra',
        lastName: 'Wilson',
        online: true,
      },
    ],
    messages: [
      {
        user: {
          id: '2',
          firstName: 'Kendra',
          lastName: 'Wilson',
        },
        message: 'Hey, how are you?',
        unread: false,
      },
      {
        user: {
          id: '2',
          firstName: 'Kendra',
          lastName: 'Wilson',
        },
        message: 'I was thinking about the new design.',
        unread: false,
      },
      {
        user: {
          id: '2',
          firstName: 'Kendra',
          lastName: 'Wilson',
        },
        message: 'Did you have time to check it?',
        unread: false,
      },
    ],
  },
  {
    id: 'dm-3',
    unread: false,
    users: [
      {
        id: '3',
        firstName: 'John',
        lastName: 'Baxter',
        online: false,
      },
    ],
    messages: [
      {
        user: {
          id: '3',
          firstName: 'John',
          lastName: 'Baxter',
        },
        message: 'Hey, how are you?',
        unread: false,
      },
      {
        user: {
          id: '3',
          firstName: 'John',
          lastName: 'Baxter',
        },
        message: 'I was thinking about the new design.',
        unread: false,
      },
      {
        user: {
          id: '3',
          firstName: 'John',
          lastName: 'Baxter',
        },
        message: 'Did you have time to check it?',
        unread: false,
      },
    ],
  },
  {
    id: 'dm-4',
    unread: true,
    users: [
      {
        id: '4',
        firstName: 'Michael',
        lastName: 'Honnings',
        online: true,
      },
      {
        id: '5',
        firstName: 'Clarissa',
        lastName: 'Miller',
        online: true,
      },
    ],
    messages: [
      {
        user: {
          id: '4',
          firstName: 'Michael',
          lastName: 'Honnings',
        },
        message: 'Hey, how are you?',
        unread: false,
      },
      {
        user: {
          id: '5',
          firstName: 'Clarissa',
          lastName: 'Miller',
        },
        message: 'I was thinking about the new design.',
        unread: true,
      },
      {
        user: {
          id: '4',
          firstName: 'Michael',
          lastName: 'Honnings',
        },
        message: 'Did you have time to check it?',
        unread: false,
      },
    ],
  },
  {
    id: 'dm-5',
    unread: false,
    users: [
      {
        id: '6',
        firstName: 'Debbie',
        lastName: 'Smith',
        online: true,
      },
      {
        id: '7',
        firstName: 'Howard',
        lastName: 'Stern',
        online: true,
      },
      {
        id: '8',
        firstName: 'Ronnie',
        lastName: 'Caruso',
        online: true,
      },
    ],
    messages: [
      {
        user: {
          id: '6',
          firstName: 'Debbie',
          lastName: 'Smith',
        },
        message: 'Hey, how are you?',
        unread: false,
      },
      {
        user: {
          id: '7',
          firstName: 'Howard',
          lastName: 'Stern',
        },
        message: 'I was thinking about the new design.',
        unread: true,
      },
      {
        user: {
          id: '8',
          firstName: 'Ronnie',
          lastName: 'Caruso',
        },
        message: 'Did you have time to check it?',
        unread: false,
      },
    ],
  },
];

export const messages = [
  {
    type: 'text',
    time: '10:21 AM',
    content: 'Hey guys, how have you been doing?',
    user: {
      id: '1',
      firstName: 'Josh',
      lastName: 'Meyers',
      avatar: '/img/avatars/15.svg',
    },
    reactions: [
      {
        emoji: '🤷',
        count: 2,
      },
    ],
  },
  {
    type: 'separator',
    time: 'Today',
  },
  {
    type: 'text',
    time: '9:58 AM',
    content:
      "Hey Josh! Didn't see your message, sorry about that. I've been doing great and those holidays were awesome!",
    user: {
      id: '2',
      firstName: 'Ray',
      lastName: 'Delano',
      avatar: '/img/avatars/14.svg',
    },
    reactions: [
      {
        emoji: '❤️',
        count: 5,
      },
    ],
  },
  {
    type: 'text',
    time: '11:23 AM',
    content:
      "Hello Josh and Ray! I was away as well for a few days, but I'm back now. Did you guys miss me? Anyways, just got back to my office and there is a pile of work waiting on my desk. Who is responsible of that?",
    user: {
      id: '3',
      firstName: 'Kendra',
      lastName: 'Wilson',
      avatar: '/img/avatars/10.svg',
    },
    reactions: [
      {
        emoji: '👍',
        count: 1,
      },
      {
        emoji: '🤔',
        count: 4,
      },
    ],
    replies: [
      {
        type: 'text',
        time: '11:38 AM',
        content:
          'Haha, yes we missed you! Welcome back and good luck with your work!',
        user: {
          id: '2',
          firstName: 'Ray',
          lastName: 'Delano',
          avatar: '/img/avatars/14.svg',
        },
      },
      {
        type: 'text',
        time: '11:44 AM',
        content: "That's good to know you're back!",
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
          avatar: '/img/avatars/15.svg',
        },
      },
      {
        type: 'text',
        time: '11:45 AM',
        content:
          "I'm not sure who is responsible for that, but I'm sure it's not me.",
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
          avatar: '/img/avatars/15.svg',
        },
      },
    ],
  },
  {
    type: 'text',
    time: '11:31 AM',
    content: "Hey there guys! Happy to know you're back!",
    user: {
      id: '8',
      firstName: 'Ronnie',
      lastName: 'Caruso',
      avatar: '/img/avatars/16.svg',
    },
  },
  {
    type: 'text',
    time: '11:47 AM',
    content:
      "Glad to see everyone is back! Let's get to work team, Iam scheduling a meeting.",
    user: {
      id: '10',
      firstName: 'Melany',
      lastName: 'Smith',
      avatar: '/img/avatars/25.svg',
    },
    reactions: [
      {
        emoji: '👍',
        count: 1,
      },
      {
        emoji: '🤔',
        count: 4,
      },
    ],
    replies: [
      {
        type: 'text',
        time: '11:38 AM',
        content:
          'Haha, yes we missed you! Welcome back and good luck with your work!',
        user: {
          id: '2',
          firstName: 'Ray',
          lastName: 'Delano',
          avatar: '/img/avatars/14.svg',
        },
      },
      {
        type: 'text',
        time: '11:44 AM',
        content: "That's good to know you're back!",
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
          avatar: '/img/avatars/15.svg',
        },
      },
      {
        type: 'text',
        time: '11:45 AM',
        content:
          "I'm not sure who is responsible for that, but I'm sure it's not me.",
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
          avatar: '/img/avatars/15.svg',
        },
      },
    ],
  },
  {
    type: 'text',
    time: '12:03 PM',
    content: "Sure, let's do it! Ready to get back at it.",
    user: {
      id: '1',
      firstName: 'Josh',
      lastName: 'Meyers',
      avatar: '/img/avatars/15.svg',
    },
  },
  {
    type: 'text',
    time: '1:24 PM',
    content:
      "Didn't know you guys were off. I have a lot of documents to send to you, Josh. I'll send them over in a few minutes.",
    user: {
      id: '10',
      firstName: 'Maya',
      lastName: 'Piretti',
      avatar: '/img/avatars/2.svg',
    },
    reactions: [
      {
        emoji: '👍',
        count: 1,
      },
    ],
    replies: [
      {
        type: 'text',
        time: '1:26 PM',
        content: 'Sure, please send them so I can take a look.',
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
          avatar: '/img/avatars/15.svg',
        },
      },
      {
        type: 'text',
        time: '1:32 PM',
        content: "Please give me a few minutes, I'm on a call.",
        user: {
          id: '10',
          firstName: 'Maya',
          lastName: 'Piretti',
          avatar: '/img/avatars/2.svg',
        },
      },
      {
        type: 'text',
        time: '1:32 PM',
        content: 'Sure, no problem.',
        user: {
          id: '1',
          firstName: 'Josh',
          lastName: 'Meyers',
          avatar: '/img/avatars/15.svg',
        },
      },
    ],
  },
  {
    type: 'text',
    time: '1:45 AM',
    content: 'Ready as well!',
    user: {
      id: '2',
      firstName: 'Ray',
      lastName: 'Delano',
      avatar: '/img/avatars/14.svg',
    },
  },
  {
    type: 'text',
    time: '2:35 PM',
    content:
      "We should probably start by reviewing Ted's design files. So far, I think he covered the user details screens and dashboard. We should start by reviewing those. Then Ray can probably start implementing using Tailwind CSS to get a high level idea of how it could look in production. Makes sense?",
    user: {
      id: '8',
      firstName: 'Ronnie',
      lastName: 'Caruso',
      avatar: '/img/avatars/16.svg',
    },
    reactions: [
      {
        emoji: '👍',
        count: 7,
      },
      {
        emoji: '🧙',
        count: 3,
      },
    ],
  },
  {
    type: 'text',
    time: '3:16 PM',
    content: 'Yes, I can start working on those right away.',
    user: {
      id: '2',
      firstName: 'Ray',
      lastName: 'Delano',
      avatar: '/img/avatars/14.svg',
    },
    reactions: [
      {
        emoji: '👍',
        count: 2,
      },
    ],
  },
  {
    type: 'text',
    time: '3:19 PM',
    content: 'Sounds good to me.',
    user: {
      id: '10',
      firstName: 'Melany',
      lastName: 'Smith',
      avatar: '/img/avatars/25.svg',
    },
  },
  {
    type: 'text',
    time: '3:24 PM',
    content:
      "Although we have Ted's files, we should definitely start planning for the next phase and grow into a full fledged design system, to avoid running into consistency issues in the future.",
    user: {
      id: '3',
      firstName: 'Kendra',
      lastName: 'Wilson',
      avatar: '/img/avatars/10.svg',
    },
    reactions: [
      {
        emoji: '🗻',
        count: 2,
      },
      {
        emoji: '🔥',
        count: 3,
      },
    ],
  },
  {
    type: 'text',
    time: '3:29 AM',
    content: "That makes sense, I'll think about it.",
    user: {
      id: '1',
      firstName: 'Josh',
      lastName: 'Meyers',
      avatar: '/img/avatars/15.svg',
    },
  },
];
