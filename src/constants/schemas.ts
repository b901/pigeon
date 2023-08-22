import Realm from 'realm';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

export class Message extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.MESSAGE,
    primaryKey: '_id',
    properties: {
      _id: '_id',
      myDid: 'myDid',
      theirDid: 'theirDid',
      timestamp: 'timestamp',
      text: 'text',
      status: 'status', // sent, delivered, read
    },
  };

  _id!: Realm.BSON.ObjectId;
  myDid!: string;
  theirDid!: string;
  timestamp!: Date;
  text!: string;
  status!: string;
}

export class Chat extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CHAT,
    primaryKey: '_id',
    properties: {
      _id: '_id',
      members: 'members',
      messages: 'messages',
    },
  };

  _id!: Realm.BSON.ObjectId;
  members!: Realm.List<Contact>;
  messages!: Realm.List<Message>;
}

export class Group extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.GROUP,
    primaryKey: '_id',
    properties: {
      _id: '_id',
      name: 'name',
      members: 'members',
      messages: 'messages',
    },
  };

  _id!: Realm.BSON.ObjectId;
  name!: string;
  members!: Realm.List<Contact>;
  messages!: Realm.List<Message>;
}

export class Contact extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CONTACT,
    primaryKey: '_id',
    properties: {
      _id: '_id',
      myDid: 'myDid',
      theirDid: 'theirDid',
      publicKey: 'publicKey',
      privateKey: 'privateKey',
      displayName: 'displayName',
      isServer: 'isServer',
      avatar: 'avatar',
    },
  };

  _id!: Realm.BSON.ObjectId;
  myDid!: string;
  theirDid!: string;
  publicKey!: string;
  privateKey!: string;
  displayName!: string;
  isServer!: boolean;
  avatar?: string;
}

export class Profile extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.PROFILE,
    primaryKey: '_id',
    properties: {
      _id: '_id',
      displayName: 'displayName',
      avatar: 'avatar',
    },
  };

  _id!: Realm.BSON.ObjectId;
  displayName!: string;
  avatar?: string;
}
