import Realm from 'realm';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

export class KeyPair extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.KEY_PAIR,
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      did: 'string',
      publicKey: 'string',
      privateKey: 'string',
    },
  };

  _id!: Realm.BSON.ObjectId;
  did!: string;
  publicKey!: string;
  privateKey!: string;
}

export class Message extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.MESSAGE,
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      sender: 'User',
      recipient: 'User',
      timestamp: 'date',
      text: 'string',
    },
  };

  _id!: Realm.BSON.ObjectId;
  sender!: User;
  recipient!: User;
  timestamp!: Date;
  text!: string;
}

export class Chat extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CHAT,
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      members: 'User[]',
      messages: 'Message[]',
    },
  };

  _id!: Realm.BSON.ObjectId;
  messages!: Realm.List<Message>;
  members!: Realm.List<User>;
}

export class Group extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.GROUP,
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      name: 'string',
      members: 'User[]',
      messages: 'Message[]',
    },
  };

  _id!: Realm.BSON.ObjectId;
  name!: string;
  members!: Realm.List<User>;
  messages!: Realm.List<Message>;
}

export class Contact extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CONTACT,
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      user: 'User',
    },
  };

  _id!: Realm.BSON.ObjectId;
  user!: User;
}

export class User extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.USER,
    primaryKey: '_id',
    properties: {
      _id: 'objectId',
      did: 'string',
      chats: 'Chat[]',
      groups: 'Group[]',
      contacts: 'Contact[]',
      firstName: 'string?',
      lastName: 'string?',
      avatar: 'string?',
    },
  };

  _id!: Realm.BSON.ObjectId;
  did?: string;
  chats?: Realm.List<Chat>;
  groups?: Realm.List<Group>;
  contacts?: Realm.List<Contact>;
  firstName?: string;
  lastName?: string;
  avatar?: string;
}
