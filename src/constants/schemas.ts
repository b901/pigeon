import Realm from 'realm';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

export class Message extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.MESSAGE,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      myDid: 'string', // fromDid
      theirDid: 'string', // toDid
      text: 'string',
      status: 'string',
    },
  };

  _id!: string;
  myDid!: string;
  theirDid!: string;
  text!: string;
  status!: string; // sent, delivered, read
}

export class Chat extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CHAT,
    primaryKey: '_id',
    properties: {
      _id: 'string',
      members: 'Contact[]',
      messages: 'Message[]',
    },
  };

  _id!: string;
  members!: Realm.List<Contact>;
  messages!: Realm.List<Message>;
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
    },
  };

  _id!: string;
  name!: string;
  members!: Realm.List<Contact>;
  messages!: Realm.List<Message>;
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
      displayName: 'string?',
      isServer: 'bool',
      avatar: 'string?',
      status: 'string', // pending, connected
      isNew: 'bool',
      createdAt: 'date',
      ttl: 'number',
    },
  };

  _id!: string;
  myDid!: string;
  theirDid!: string;
  myPublicKey!: string;
  theirPublicKey!: string;
  privateKey!: string;
  displayName?: string;
  isServer!: boolean;
  avatar?: string;
  status!: string;
  createdAt!: Date;
  ttl!: number;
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
