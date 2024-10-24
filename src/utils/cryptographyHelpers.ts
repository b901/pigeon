import { Platform } from 'react-native';
import Crypto from 'react-native-quick-crypto';
import * as bip39 from 'bip39';
import { x25519 } from '@noble/curves/ed25519';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import {
  Message,
  DIDCommMessage,
} from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver';
import CustomSecretsResolver from '~utils/CustomSecretsResolver';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import SCREENS from '~constants/screens';
import { ErrorCodes, ErrorMessages } from '~utils/errors/ErrorCodes';
import CustomError from '~utils/errors/CustomError';
import { DidCommMessage } from '~constants/schemas';
import { Contact } from 'react-native-select-contact';

const REACTIONS_MAP = {
  like: '👍',
  love: '❤️',
  haha: '😂',
  wow: '😮',
  sad: '😢',
  angry: '😡',
  cool: '😎',
  dislike: '👎',
  nice: '🙌',
};

type ReactionType = keyof typeof REACTIONS_MAP;

type GeneratePeerDid = {
  did: string;
  publicKey: Uint8Array;
  privateKey: Uint8Array;
};

type WalletMessage = {
  _id: 'string';
  chatId: 'string';
  isPinned: 'bool';
  didCommMessage: DIDCommMessage;
  status?: 'string';
} | null;

type Reaction = {
  messageId: string;
  emoji?: string;
  myDid: string;
};

export const generateNewUUID = (): string => {
  return new Realm.BSON.UUID().toString();
};

export const encodeUInt8ArrayToBase64String = (arr: Uint8Array) => {
  const base64String = btoa(String.fromCharCode(...arr));

  return base64String
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/[=]+$/, '');
};

export const decodeBase64StringToUInt8Array = (base64String: string) => {
  let regularBase64 = base64String.replace(/-/g, '+').replace(/_/g, '/');

  while (regularBase64.length % 4 !== 0) {
    regularBase64 += '=';
  }

  return new Uint8Array(
    atob(regularBase64)
      .split('')
      .map(char => char.charCodeAt(0)),
  );
};

export const hashValue = (value: string) => {
  return Crypto.createHash('sha256').update(value).digest('hex');
};

export const generateRandomBytes = (length: number) => {
  const randomBytes = Crypto.randomBytes(length);
  return new Uint8Array(randomBytes);
};

const generateX25519KeyPair = () => {
  const privateKey = x25519.utils.randomPrivateKey();
  const publicKey = x25519.getPublicKey(privateKey);

  return { publicKey, privateKey };
};

export const generatePeerDid = (): GeneratePeerDid => {
  const { publicKey, privateKey } = generateX25519KeyPair();

  const publicKeyMultihash = encodeMultihash(publicKey, 'sha2-256');
  const base58PublicKeyMultihash = bs58.encode(publicKeyMultihash);

  const did = 'did:peer:0z' + base58PublicKeyMultihash;

  return {
    did,
    publicKey,
    privateKey,
  };
};

const packMessage = async (
  message: any,
  myDid: string,
  theirDid: string,
  realm: Realm,
) => {
  try {
    const newMessageObject = new Message(message);

    const didResolver = new CustomDidResolver(realm);
    const secretsResolver = new CustomSecretsResolver(realm);

    const [encryptedMsg] = await newMessageObject.pack_encrypted(
      theirDid, // To
      myDid, // From
      null, // Sign by TODO: (check this why it only works with null)
      didResolver,
      secretsResolver,
      {
        forward: true, // Needs to be true if we have a mediator.
      },
    );

    return encryptedMsg;
  } catch (error) {
    console.log(ErrorCodes.PACK_MESSAGE_ERROR, error);
    throw new CustomError(ErrorCodes.PACK_MESSAGE_ERROR);
  }
};

export const unpackMessage = async (encryptedMessage: string, realm: Realm) => {
  try {
    const didResolver = new CustomDidResolver(realm);
    const secretsResolver = new CustomSecretsResolver(realm);

    const [decryptedMessage] = await Message.unpack(
      encryptedMessage,
      didResolver,
      secretsResolver,
      {},
    );

    return decryptedMessage.as_value();
  } catch (error) {
    console.log(ErrorCodes.UNPACK_MESSAGE_ERROR, error);
    throw new CustomError(ErrorCodes.UNPACK_MESSAGE_ERROR);
  }
};

export const deleteMessagesForMe = (
  realm: Realm,
  messageIds: Array<string>,
) => {
  try {
    realm.write(() => {
      const messagesToDelete = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered('_id in $0', messageIds);

      realm.delete(messagesToDelete);
    });
  } catch (error) {
    throw error;
  }
};

export const deleteMessages = async (
  realm: Realm,
  socketSendMessage: (message: any, callback?: any) => void,
  myDid: string,
  theirDid: string,
  messageIds: Array<string>,
) => {
  try {
    const didCommMessage: DIDCommMessage = {
      id: generateNewUUID(),
      typ: 'application/didcomm-plain+json',
      type: 'https://pigeonapp.org/protocol/didcomm/1.0/delete-messages',
      from: myDid,
      to: [theirDid],
      body: { messageIds },
    };

    const packedMessage = await packMessage(
      didCommMessage,
      myDid,
      theirDid,
      realm,
    );

    if (packedMessage) {
      const messageToSend = {
        packedMessage,
        messageType: 'delete-messages', // TODO: Use this for now. This is because mediator currently cannot see message type using DIDComm.
      };

      socketSendMessage(messageToSend, (response: any) => {
        if (response.status === 'OK') {
          realm.write(() => {
            const messagesToDelete = realm
              .objects(REALM_SCHEMA_NAMES.MESSAGE)
              .filtered('_id in $0', messageIds);

            realm.delete(messagesToDelete);
          });
        }
      });
    }
  } catch (error) {
    throw error;
  }
};

export const reactToMessage = async (
  realm: Realm,
  socketSendMessage: (message: any, callback?: any) => void,
  myDid: string,
  theirDid: string,
  messageId: string,
  emojiCode: ReactionType | undefined,
) => {
  try {
    const reaction = {
      emoji: emojiCode,
      myDid,
      messageId,
    };

    const didCommMessage: DIDCommMessage = {
      id: generateNewUUID(),
      typ: 'application/didcomm-plain+json',
      type: 'https://pigeonapp.org/protocol/didcomm/1.0/message-reaction',
      from: myDid,
      to: [theirDid],
      body: { messageId, reactions: [reaction] },
    };

    const packedMessage = await packMessage(
      didCommMessage,
      myDid,
      theirDid,
      realm,
    );

    if (packedMessage) {
      const messageToSend = {
        packedMessage,
        messageType: 'message-reaction', // TODO: Use this for now. This is because mediator currently cannot see message type using DIDComm.
      };

      socketSendMessage(messageToSend, (response: any) => {
        if (response.status === 'OK') {
          realm.write(() => {
            const messageToUpdate: WalletMessage = realm.objectForPrimaryKey(
              REALM_SCHEMA_NAMES.MESSAGE,
              messageId,
            );

            if (messageToUpdate) {
              const reactionToUpdate =
                messageToUpdate.didCommMessage.body.reactions.find(
                  (r: Reaction) => r.myDid === myDid,
                );

              if (reactionToUpdate && !emojiCode) {
                realm.delete(reactionToUpdate);
              } else if (reactionToUpdate && emojiCode) {
                reactionToUpdate.emoji = emojiCode;
              } else {
                messageToUpdate.didCommMessage.body.reactions.push(reaction);
              }
            }
          });
        }
      });
    }
  } catch (error) {
    throw error;
  }
};

export const sendMessage = async (
  realm: Realm,
  socketSendMessage: (message: any, callback?: any) => void,
  myDid: string,
  theirDid: string,
  chatId: string,
  text: string,
  attachments: Array<any> = [],
  repliedToMessage: {
    repliedToMessageId: string;
    textMessage: string;
    chatMember: string;
  } | null = null,
) => {
  try {
    const didCommMessage: DIDCommMessage = {
      id: generateNewUUID(),
      typ: 'application/didcomm-plain+json',
      type: 'https://pigeonapp.org/protocol/didcomm/1.0/message',
      from: myDid,
      to: [theirDid],
      created_time: new Date().getTime(),
      body: { textMessage: text, chatId, repliedToMessage },
      attachments,
    };

    const messageForWallet = {
      _id: didCommMessage.id,
      chatId,
      didCommMessage,
      status: 'pending',
      isPinned: false,
    };

    try {
      realm.write(() => {
        realm.create(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);
      });
    } catch (error) {
      console.error(ErrorCodes.REALM_WRITE_ERROR, error);
      throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
    }

    if (Platform.OS === 'ios') {
      // TODO: Because iOS Swift wrapper doesn't currently support snake case keys.
      //       Remove this when it's fixed.
      didCommMessage.createdTime = didCommMessage.created_time;
      delete didCommMessage.created_time;
    }

    let packedMessage;

    try {
      packedMessage = await packMessage(didCommMessage, myDid, theirDid, realm);
    } catch (error) {
      throw error;
    }

    const messageToSend = {
      packedMessage,
    };

    try {
      socketSendMessage(messageToSend, (response: any) => {
        realm.write(() => {
          const objectToUpdate = realm.objectForPrimaryKey(
            REALM_SCHEMA_NAMES.MESSAGE,
            didCommMessage.id,
          );

          if (objectToUpdate && response.status === 'OK') {
            objectToUpdate.status = 'sent';
          }
        });
      });
    } catch (error) {
      console.error(ErrorCodes.SEND_MESSAGE_ERROR, error);
      throw new CustomError(ErrorCodes.SEND_MESSAGE_ERROR);
    }
  } catch (error) {
    throw error;
  }
};

export const receiveMessage = async (
  message: string,
  realm: Realm,
  socketSendMessage: (message: string) => void,
) => {
  try {
    let unpackedDidCommMessage: DidCommMessage;

    try {
      unpackedDidCommMessage = await unpackMessage(message, realm);
    } catch (error) {
      throw error;
    }

    if (unpackedDidCommMessage.type.includes('delete-messages')) {
      try {
        const messageIds = unpackedDidCommMessage.body.messageIds;

        realm.write(() => {
          const messagesToDelete = realm
            .objects(REALM_SCHEMA_NAMES.MESSAGE)
            .filtered('_id in $0', messageIds);

          realm.delete(messagesToDelete);
        });
      } catch (error) {
        console.error(ErrorCodes.REALM_DELETE_ERROR, error);
        throw new CustomError(ErrorCodes.REALM_DELETE_ERROR);
      }
    } else if (unpackedDidCommMessage.type.includes('message-reaction')) {
      try {
        realm.write(() => {
          const messageToUpdate: WalletMessage = realm.objectForPrimaryKey(
            REALM_SCHEMA_NAMES.MESSAGE,
            unpackedDidCommMessage.body.messageId,
          );

          if (messageToUpdate) {
            const reactionToUpdate =
              messageToUpdate.didCommMessage.body.reactions.find(
                (r: Reaction) => r.myDid === unpackedDidCommMessage.from,
              );

            if (reactionToUpdate) {
              reactionToUpdate.emoji =
                unpackedDidCommMessage.body.reactions?.[0].emoji;
            } else {
              messageToUpdate.didCommMessage.body.reactions.push(
                unpackedDidCommMessage.body.reactions?.[0],
              );
            }
          }
        });
      } catch (error) {
        console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
      }
    } else {
      const repackedDidCommMessage: DIDCommMessage = {
        id: unpackedDidCommMessage.id,
        typ: 'application/didcomm-plain+json',
        type: 'https://pigeonapp.org/protocol/didcomm/1.0/message',
        from: unpackedDidCommMessage.from,
        to: unpackedDidCommMessage.to,
        created_time: parseInt(
          unpackedDidCommMessage.created_time ||
            unpackedDidCommMessage.createdTime,
          10,
        ),
        body: unpackedDidCommMessage.body,
        attachments: unpackedDidCommMessage.attachments,
      };

      const messageForWallet = {
        _id: unpackedDidCommMessage.id,
        chatId: unpackedDidCommMessage.body.chatId,
        didCommMessage: repackedDidCommMessage,
        isPinned: false,
      };

      let existingChat;
      let existingContact: any;

      try {
        existingChat = realm.objectForPrimaryKey(
          REALM_SCHEMA_NAMES.CHAT,
          unpackedDidCommMessage.body.chatId,
        );

        existingContact = realm
          .objects(REALM_SCHEMA_NAMES.CONTACT)
          .filtered(`theirDid == "${unpackedDidCommMessage.from}"`);
      } catch (error) {
        console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
      }

      try {
        if (!existingChat) {
          realm.write(() => {
            realm.create(REALM_SCHEMA_NAMES.CHAT, {
              _id: unpackedDidCommMessage.body.chatId,
              members: [existingContact[0]._id],
              isNew: false,
              isMuted: false,
              isHidden: false,
              isPinned: false,
              isMarkedAsUnread: false,
            });
          });
        }

        realm.write(() => {
          realm.create(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);
        });
      } catch (error) {
        console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
      }
    }
  } catch (error) {
    throw error;
  }
};

export const deleteChat = async (
  realm: Realm,
  chatIdToDelete: string | null,
) => {
  if (realm && chatIdToDelete) {
    try {
      const chatToDelete = realm.objectForPrimaryKey(
        REALM_SCHEMA_NAMES.CHAT,
        chatIdToDelete,
      );

      const messagesToDelete = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatIdToDelete}"`);

      if (chatToDelete) {
        realm.write(() => {
          realm.delete(chatToDelete);
        });
      }

      if (messagesToDelete.length > 0) {
        realm.write(() => {
          realm.delete(messagesToDelete);
        });
      }
    } catch (error) {
      throw new Error('Failed to delete chat' + error);
    }
  } else {
    throw new Error('Failed to delete chat, chatId is missing.');
  }
};

export const deleteContact = async (realm: Realm, _id: string | undefined) => {
  if (realm && _id) {
    try {
      const contactToDelete = realm.objectForPrimaryKey(
        REALM_SCHEMA_NAMES.CONTACT,
        _id,
      );

      if (contactToDelete) {
        realm.write(() => {
          realm.delete(contactToDelete);
        });
      }
    } catch (error) {
      throw new Error('Failed to delete contact' + error);
    }
  } else {
    throw new Error('Failed to delete contact, _id is missing.');
  }
};

export const startNewChat = async (
  realm: Realm,
  _id: string | undefined,
  navigation: any,
) => {
  if (realm && _id) {
    try {
      const existingChat = realm
        .objects(REALM_SCHEMA_NAMES.CHAT)
        .filtered(`ANY members == '${_id}'`);

      if (existingChat.length > 0) {
        navigation.navigate(SCREENS.CHAT, {
          chatId: existingChat[0]._id,
        });
        return;
      } else {
        const newChat = {
          _id: generateNewUUID(),
          members: [_id],
          isNew: false,
          isMuted: false,
          isHidden: false,
          isPinned: false,
          isMarkedAsUnread: false,
        };

        const writtenNewChat = realm.write(() => {
          return realm.create(REALM_SCHEMA_NAMES.CHAT, newChat);
        });

        if (writtenNewChat) {
          navigation.navigate(SCREENS.CHAT, {
            chatId: newChat._id,
          });
        }
      }
    } catch (error) {
      throw new Error('Failed to start new chat' + error);
    }
  } else {
    throw new Error('Failed to start new chat, _id is missing.');
  }
};

export function generateMnemonic(): string {
  return bip39.generateMnemonic(128);
}

export function deriveKey(mnemonic: string): Uint8Array {
  const seed = bip39.mnemonicToSeedSync(mnemonic);
  return Crypto.createHash('sha256').update(Buffer.from(seed)).digest();
}

export function validateMnemonic(mnemonic: string): boolean {
  return bip39.validateMnemonic(mnemonic);
}
