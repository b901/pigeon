import Realm from 'realm';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

export class Message extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.MESSAGE,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      myDid: 'string',
      theirDid: 'string',
      text: 'string',
      status: 'string',
      isPinned: 'bool',
      reaction: 'string?',
      repliedToId: 'string?',
    },
  };

  _id!: string;
  myDid!: string;
  theirDid!: string;
  text!: string;
  status!: string; // sent, delivered, read
  isPinned!: false;
  reaction?: string;
  repliedToId?: string;
}

export class Chat extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CHAT,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      members: 'Contact[]',
      messages: 'Message[]',
      isNew: 'bool',
      isMuted: 'bool',
      isHidden: 'bool',
      isPinned: 'bool',
      isMarkedAsUnread: 'bool',
    },
  };

  _id!: string;
  members!: Realm.List<Contact>;
  messages!: Realm.List<Message>;
  isNew!: boolean;
  isMuted!: boolean;
  isHidden!: boolean;
  isPinned!: boolean;
  isMarkedAsUnread!: boolean;
}

export class Group extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.GROUP,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      name: 'string',
      members: 'Contact[]',
      messages: 'Message[]',
      isNew: 'bool',
      isMuted: 'bool',
      isHidden: 'bool',
      isPinned: 'bool',
      isMarkedAsUnread: 'bool',
    },
  };

  _id!: string;
  name!: string;
  members!: Realm.List<Contact>;
  messages!: Realm.List<Message>;
  isNew!: boolean;
  isMuted!: boolean;
  isHidden!: boolean;
  isPinned!: boolean;
  isMarkedAsUnread!: boolean;
}

export class Contact extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CONTACT,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      myDid: 'string',
      theirDid: 'string',
      myPublicKey: 'string',
      theirPublicKey: 'string',
      privateKey: 'string',
      isServer: 'bool',
      status: 'string', // pending, connected
      serverContactId: 'string?', // Koristi se za brisanje kontakta i iz baze na serveru, ako se obrise u aplikaciji
      displayName: 'string?',
      avatar: 'string?',
      createdAt: 'date?',
      ttl: 'int?',
    },
  };

  _id!: string;
  myDid!: string;
  theirDid!: string;
  myPublicKey!: string;
  theirPublicKey!: string;
  privateKey!: string;
  isServer!: boolean;
  status!: string;
  serverContactId?: string;
  displayName?: string;
  avatar?: string;
  createdAt?: Date;
  ttl?: number;
}

export class Profile extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.PROFILE,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      displayName: 'string',
      avatar: 'string?',
    },
  };

  _id!: string;
  displayName!: string;
  avatar?: string;
}
