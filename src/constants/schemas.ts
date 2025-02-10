// import { REALM_SCHEMA_NAMES } from '~constants/keys';
//
// export class AttachmentData extends Realm.Object {
//   static schema = {
//     name: 'AttachmentData',
//     embedded: true,
//     properties: {
//       base64: 'string?',
//       json: 'string?',
//       hash: 'string?',
//       links: 'string?[]',
//     },
//   };
//
//   base64?: string;
//   json?: string;
//   hash?: string;
//   links?: string[];
// }
//
// export class Attachment extends Realm.Object {
//   static schema = {
//     name: 'Attachment',
//     embedded: true,
//     properties: {
//       id: 'string',
//       description: 'string',
//       data: 'AttachmentData',
//     },
//   };
//
//   id!: string;
//   description!: string;
//   data!: AttachmentData;
// }
//
// export class RepliedToMessage extends Realm.Object {
//   static schema = {
//     name: 'RepliedToMessage',
//     embedded: true,
//     properties: {
//       repliedToMessageId: 'string',
//       textMessage: 'string',
//       chatMember: 'string',
//     },
//   };
//
//   repliedToMessageId!: string;
//   textMessage!: string;
//   chatMember!: string;
// }
//
// export class Reaction extends Realm.Object {
//   static schema = {
//     name: 'Reaction',
//     embedded: true,
//     properties: {
//       messageId: 'string',
//       myDid: 'string',
//       emoji: 'string?',
//     },
//   };
//
//   messageId!: string;
//   myDid!: string;
//   emoji?: string;
// }
//
// export class Body extends Realm.Object {
//   static schema = {
//     name: 'Body',
//     embedded: true,
//     properties: {
//       textMessage: 'string?',
//       chatId: 'string?',
//       messageId: 'string?',
//       repliedToMessage: 'RepliedToMessage?',
//       reactions: 'Reaction[]',
//     },
//   };
//
//   textMessage?: string;
//   chatId?: string;
//   messageId?: string;
//   repliedToMessage?: RepliedToMessage;
//   reactions?: Reaction[];
// }
//
// export class DidCommMessage extends Realm.Object {
//   static schema = {
//     name: 'DidCommMessage',
//     embedded: true,
//     properties: {
//       id: 'string',
//       typ: 'string',
//       type: 'string',
//       from: 'string',
//       to: 'string[]',
//       created_time: 'int?',
//       expires_time: 'int?',
//       body: 'Body',
//       attachments: 'Attachment[]',
//     },
//   };
//
//   id!: string;
//   typ!: string;
//   type!: string;
//   from!: string;
//   to!: string[];
//   created_time?: number;
//   expires_time?: number;
//   body!: Body;
//   attachments!: Attachment[];
// }
//
// export class Message extends Realm.Object {
//   static schema = {
//     name: REALM_SCHEMA_NAMES.MESSAGE,
//     primaryKey: '_id',
//     properties: {
//       _id: 'string',
//       chatId: 'string',
//       isPinned: 'bool',
//       didCommMessage: 'DidCommMessage',
//       status: 'string?',
//     },
//   };
//
//   _id!: string;
//   chatId!: string;
//   isPinned!: false;
//   didCommMessage!: DidCommMessage;
//   status?: string; // pending, sent, delivered, read, failed
//   reaction?: string;
// }
//
// export class Chat extends Realm.Object {
//   static schema = {
//     name: REALM_SCHEMA_NAMES.CHAT,
//     primaryKey: '_id',
//     properties: {
//       _id: 'string',
//       members: 'string[]',
//       isNew: 'bool',
//       isMuted: 'bool',
//       isHidden: 'bool',
//       isPinned: 'bool',
//       isMarkedAsUnread: 'bool',
//     },
//   };
//
//   _id!: string;
//   members!: Realm.List<string>;
//   isNew!: boolean;
//   isMuted!: boolean;
//   isHidden!: boolean;
//   isPinned!: boolean;
//   isMarkedAsUnread!: boolean;
// }
//
// export class Group extends Realm.Object {
//   static schema = {
//     name: REALM_SCHEMA_NAMES.GROUP,
//     primaryKey: '_id',
//     properties: {
//       _id: 'string',
//       name: 'string',
//       members: 'string[]',
//       messages: 'Message[]',
//       isNew: 'bool',
//       isMuted: 'bool',
//       isHidden: 'bool',
//       isPinned: 'bool',
//       isMarkedAsUnread: 'bool',
//     },
//   };
//
//   _id!: string;
//   name!: string;
//   members!: Realm.List<string>;
//   messages!: Realm.List<Message>;
//   isNew!: boolean;
//   isMuted!: boolean;
//   isHidden!: boolean;
//   isPinned!: boolean;
//   isMarkedAsUnread!: boolean;
// }
//
// export class DidData extends Realm.Object {
//   static schema = {
//     name: 'DidData',
//     primaryKey: '_id',
//     properties: {
//       _id: 'string', // did
//       publicKey: 'string',
//       privateKey: 'string?',
//     },
//   };
//
//   _id!: string;
//   publicKey!: string;
//   privateKey?: string;
// }
//
// export class Contact extends Realm.Object {
//   static schema = {
//     name: REALM_SCHEMA_NAMES.CONTACT,
//     primaryKey: '_id',
//     properties: {
//       _id: 'string',
//       myDid: 'string',
//       theirDid: 'string',
//       isServer: 'bool',
//       status: 'string', // pending, connected
//       routingKeys: 'string[]',
//       displayName: 'string?',
//       avatar: 'string?',
//       createdAt: 'date?',
//       ttl: 'int?',
//     },
//   };
//
//   _id!: string;
//   myDid!: string;
//   theirDid!: string;
//   isServer!: boolean;
//   status!: string;
//   routingKeys!: Realm.List<string>;
//   displayName?: string;
//   avatar?: string;
//   createdAt?: Date;
//   ttl?: number;
// }
//
// export class Profile extends Realm.Object {
//   static schema = {
//     name: REALM_SCHEMA_NAMES.PROFILE,
//     primaryKey: '_id',
//     properties: {
//       _id: 'string',
//       displayName: 'string',
//       avatar: 'string?',
//     },
//   };
//
//   _id!: string;
//   displayName!: string;
//   avatar?: string;
// }
