const CONTACTS = [
  {
    id: 1,
    firstName: 'Sara',
    lastName: 'Koprivica',
    avatar: require('~assets/images/sara.png'),
  },
  {
    id: 2,
    firstName: 'Sava',
    lastName: 'Boksan',
    avatar: require('~assets/images/sava.jpg'),
  },
  {
    id: 3,
    firstName: 'Danica',
    lastName: 'Boksan',
    avatar: require('~assets/images/danica.png'),
  },
  {
    id: 4,
    firstName: 'Mama',
    lastName: '',
    avatar: '',
  },
  {
    id: 5,
    firstName: 'Elena',
    lastName: 'Koprivica',
    avatar: require('~assets/images/elena.jpg'),
  },
];

const MESSAGES = [
  [
    {
      id: 1,
      sender: 'me',
      recipient: CONTACTS[0],
      timestamp: '14:22 PM',
      text: 'Cao :-*',
    },
    {
      id: 2,
      sender: 'me',
      recipient: CONTACTS[0],
      timestamp: '14:22 PM',
      text: 'Sta radimo?',
    },
    {
      id: 3,
      sender: CONTACTS[0],
      recipient: 'me',
      timestamp: '14:23 PM',
      text: 'Evo odmaramo :-*',
    },
  ],
  [
    {
      id: 1,
      sender: 'me',
      recipient: CONTACTS[1],
      timestamp: '11:22 PM',
      text: 'Gde je onaj link sto si mi poslao?',
    },
    {
      id: 2,
      sender: 'me',
      recipient: CONTACTS[1],
      timestamp: '11:22 PM',
      text: 'Ne vidim ga?',
    },
    {
      id: 3,
      sender: CONTACTS[1],
      recipient: 'me',
      timestamp: '11:23 PM',
      text: 'Saljem ti na fb ponovo',
    },
  ],
  [
    {
      id: 1,
      sender: CONTACTS[3],
      recipient: 'me',
      timestamp: '10:01 AM',
      text: 'Sta radis sine?',
    },
    {
      id: 2,
      sender: 'me',
      recipient: CONTACTS[3],
      timestamp: '11:018 AM',
      text: 'Evo na poslu',
    },
  ],
];

const CHATS = [
  {
    id: 1,
    members: [CONTACTS[0]],
    messages: MESSAGES[0],
  },
  {
    id: 2,
    members: [CONTACTS[1]],
    messages: MESSAGES[1],
  },
  {
    id: 3,
    members: [CONTACTS[3]],
    messages: MESSAGES[2],
  },
];

const GROUPS = [
  {
    id: 1,
    name: 'Boksani',
    members: [CONTACTS[3], CONTACTS[2], CONTACTS[1]],
    messages: [],
  },
  {
    id: 2,
    name: 'Put u London',
    members: [CONTACTS[0], CONTACTS[2], CONTACTS[1]],
    messages: [],
  },
];

const PROFILE = {
  id: 1,
  firstName: 'Bogdan',
  lastName: 'Boksan',
  chats: CHATS,
  groups: GROUPS,
  contacts: CONTACTS,
  avatar: require('~assets/images/bogdan.jpg'),
};

export default PROFILE;
