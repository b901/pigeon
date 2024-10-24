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
  try {
    return new Realm.BSON.UUID().toString();
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.GENERATE_UUID_ERROR], error);
    throw new CustomError(ErrorCodes.GENERATE_UUID_ERROR);
  }
};

export const encodeUInt8ArrayToBase64String = (arr: Uint8Array) => {
  try {
    const base64String = btoa(String.fromCharCode(...arr));

    return base64String
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/[=]+$/, '');
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.BASE64_ENCODE_ERROR], error);
    throw new CustomError(ErrorCodes.BASE64_ENCODE_ERROR);
  }
};

export const decodeBase64StringToUInt8Array = (base64String: string) => {
  try {
    let regularBase64 = base64String.replace(/-/g, '+').replace(/_/g, '/');

    while (regularBase64.length % 4 !== 0) {
      regularBase64 += '=';
    }

    return new Uint8Array(
      atob(regularBase64)
        .split('')
        .map(char => char.charCodeAt(0)),
    );
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.BASE64_DECODE_ERROR], error);
    throw new CustomError(ErrorCodes.BASE64_DECODE_ERROR);
  }
};

export const hashValue = (value: string) => {
  try {
    return Crypto.createHash('sha256').update(value).digest('hex');
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.HASHING_ERROR], error);
    throw new CustomError(ErrorCodes.HASHING_ERROR);
  }
};

export const generateRandomBytes = (length: number) => {
  try {
    const randomBytes = Crypto.randomBytes(length);
    return new Uint8Array(randomBytes);
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.GENERATE_RANDOM_BYTES_ERROR], error);
    throw new CustomError(ErrorCodes.GENERATE_RANDOM_BYTES_ERROR);
  }
};

const generateX25519KeyPair = () => {
  try {
    const privateKey = x25519.utils.randomPrivateKey();
    const publicKey = x25519.getPublicKey(privateKey);

    return { publicKey, privateKey };
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.GENERATE_KEYPAIR_ERROR], error);
    throw new CustomError(ErrorCodes.GENERATE_KEYPAIR_ERROR);
  }
};

export const generatePeerDid = (): GeneratePeerDid => {
  try {
    const { publicKey, privateKey } = generateX25519KeyPair();

    const publicKeyMultihash = encodeMultihash(publicKey, 'sha2-256');
    const base58PublicKeyMultihash = bs58.encode(publicKeyMultihash);

    const did = 'did:peer:0z' + base58PublicKeyMultihash;

    return {
      did,
      publicKey,
      privateKey,
    };
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.GENERATE_PEER_DID_ERROR], error);
    throw new CustomError(ErrorCodes.GENERATE_PEER_DID_ERROR);
  }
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
  let messagesToDelete: any;

  try {
    messagesToDelete = realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered('_id in $0', messageIds);

    if (messagesToDelete.length === 0) {
      console.log(ErrorCodes.MESSAGE_NOT_FOUND);
      throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
    }
  } catch (error) {
    if (error instanceof CustomError) {
      throw error;
    } else {
      console.log(ErrorCodes.REALM_READ_ERROR, error);
      throw new CustomError(ErrorCodes.REALM_READ_ERROR);
    }
  }

  try {
    realm.write(() => {
      realm.delete(messagesToDelete);
    });
  } catch (error) {
    console.log(ErrorCodes.REALM_DELETE_ERROR, error);
    throw new CustomError(ErrorCodes.REALM_DELETE_ERROR);
  }
};

export const deleteMessages = async (
  realm: Realm,
  socketSendMessage: (message: any, callback?: any) => void,
  myDid: string,
  theirDid: string,
  messageIds: Array<string>,
) => {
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

    try {
      socketSendMessage(messageToSend, (response: any) => {
        if (response.status === 'OK') {
          let messagesToDelete: any;

          try {
            messagesToDelete = realm
              .objects(REALM_SCHEMA_NAMES.MESSAGE)
              .filtered('_id in $0', messageIds);

            if (messagesToDelete.length === 0) {
              console.error(ErrorMessages[ErrorCodes.MESSAGE_NOT_FOUND]);
              throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
            }
          } catch (error) {
            if (error instanceof CustomError) {
              throw error;
            } else {
              console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR]);
              throw new CustomError(ErrorCodes.REALM_READ_ERROR);
            }
          }

          try {
            realm.write(() => {
              realm.delete(messagesToDelete);
            });
          } catch (error) {
            console.error(ErrorMessages[ErrorCodes.REALM_DELETE_ERROR]);
            throw new CustomError(ErrorCodes.REALM_DELETE_ERROR);
          }
        } else {
          console.error(ErrorMessages[ErrorCodes.MESSAGE_ACK_ERROR]);
          throw new CustomError(ErrorCodes.MESSAGE_ACK_ERROR);
        }
      });
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      } else {
        console.error(ErrorMessages[ErrorCodes.SOCKET_SEND_ERROR]);
        throw new CustomError(ErrorCodes.SOCKET_SEND_ERROR);
      }
    }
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

  const messageToSend = {
    packedMessage,
    messageType: 'message-reaction', // TODO: Use this for now. This is because mediator currently cannot see message type using DIDComm.
  };

  try {
    socketSendMessage(messageToSend, (response: any) => {
      if (response.status === 'OK') {
        let messageToUpdate: WalletMessage;

        try {
          messageToUpdate = realm.objectForPrimaryKey(
            REALM_SCHEMA_NAMES.MESSAGE,
            messageId,
          );

          if (!messageToUpdate) {
            console.error(ErrorMessages[ErrorCodes.MESSAGE_NOT_FOUND]);
            throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
          }
        } catch (error) {
          if (error instanceof CustomError) {
            throw error;
          } else {
            console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
            throw new CustomError(ErrorCodes.REALM_READ_ERROR);
          }
        }

        let reactionToUpdate: Reaction;

        try {
          reactionToUpdate =
            messageToUpdate?.didCommMessage.body.reactions.find(
              (r: Reaction) => r.myDid === myDid,
            );

          if (!reactionToUpdate) {
            console.error(ErrorMessages[ErrorCodes.REACTION_NOT_FOUND]);
            throw new CustomError(ErrorCodes.REACTION_NOT_FOUND);
          }
        } catch (error) {
          if (error instanceof CustomError) {
            throw error;
          } else {
            console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
            throw new CustomError(ErrorCodes.REALM_READ_ERROR);
          }
        }

        try {
          realm.write(() => {
            if (reactionToUpdate && !emojiCode) {
              realm.delete(reactionToUpdate);
            } else if (reactionToUpdate && emojiCode) {
              reactionToUpdate.emoji = emojiCode;
            } else {
              messageToUpdate?.didCommMessage.body.reactions.push(reaction);
            }
          });
        } catch (error) {
          console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], error);
          throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
        }
      } else {
        console.error(ErrorMessages[ErrorCodes.MESSAGE_ACK_ERROR]);
        throw new CustomError(ErrorCodes.MESSAGE_ACK_ERROR);
      }
    });
  } catch (error) {
    if (error instanceof CustomError) {
      throw error;
    } else {
      console.error(ErrorMessages[ErrorCodes.SEND_MESSAGE_ERROR], error);
      throw new CustomError(ErrorCodes.SEND_MESSAGE_ERROR);
    }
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

  const packedMessage = await packMessage(
    didCommMessage,
    myDid,
    theirDid,
    realm,
  );

  const messageToSend = {
    packedMessage,
  };

  try {
    socketSendMessage(messageToSend, (response: any) => {
      if (response.status === 'OK') {
        let objectToUpdate: WalletMessage;

        try {
          objectToUpdate = realm.objectForPrimaryKey(
            REALM_SCHEMA_NAMES.MESSAGE,
            didCommMessage.id,
          );

          if (!objectToUpdate) {
            console.error(ErrorMessages[ErrorCodes.MESSAGE_NOT_FOUND]);
            throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
          }
        } catch (error) {
          if (error instanceof CustomError) {
            throw error;
          } else {
            console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
            throw new CustomError(ErrorCodes.REALM_READ_ERROR);
          }
        }

        try {
          realm.write(() => {
            if (objectToUpdate) {
              objectToUpdate.status = 'sent' as any;
            }
          });
        } catch (error) {
          console.error(ErrorCodes.REALM_WRITE_ERROR, error);
          throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
        }
      } else {
        console.error(ErrorMessages[ErrorCodes.MESSAGE_ACK_ERROR]);
        throw new CustomError(ErrorCodes.MESSAGE_ACK_ERROR);
      }
    });
  } catch (error) {
    if (error instanceof CustomError) {
      throw error;
    } else {
      console.error(ErrorMessages[ErrorCodes.SEND_MESSAGE_ERROR], error);
      throw new CustomError(ErrorCodes.SEND_MESSAGE_ERROR);
    }
  }
};

export const receiveMessage = async (
  message: string,
  realm: Realm,
  socketSendMessage: (message: string) => void,
) => {
  let unpackedDidCommMessage: DidCommMessage;

  try {
    unpackedDidCommMessage = await unpackMessage(message, realm);
  } catch (error) {
    throw error;
  }

  if (unpackedDidCommMessage.type.includes('delete-messages')) {
    const messageIds = unpackedDidCommMessage.body.messageIds;

    let messagesToDelete: any;

    try {
      messagesToDelete = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered('_id in $0', messageIds);

      if (messagesToDelete.length === 0) {
        console.error(ErrorMessages[ErrorCodes.MESSAGE_NOT_FOUND]);
        throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      } else {
        console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_READ_ERROR);
      }
    }

    try {
      realm.write(() => {
        realm.delete(messagesToDelete);
      });
    } catch (error) {
      console.error(ErrorMessages[ErrorCodes.REALM_DELETE_ERROR], error);
      throw new CustomError(ErrorCodes.REALM_DELETE_ERROR);
    }
  } else if (unpackedDidCommMessage.type.includes('message-reaction')) {
    let messageToUpdate: WalletMessage;

    try {
      messageToUpdate = realm.objectForPrimaryKey(
        REALM_SCHEMA_NAMES.MESSAGE,
        unpackedDidCommMessage.body.messageId,
      );

      if (!messageToUpdate) {
        console.error(ErrorMessages[ErrorCodes.MESSAGE_NOT_FOUND]);
        throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      } else {
        console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_READ_ERROR);
      }
    }

    let reactionToUpdate: Reaction;

    try {
      reactionToUpdate = messageToUpdate.didCommMessage.body.reactions.find(
        (r: Reaction) => r.myDid === unpackedDidCommMessage.from,
      );

      if (!reactionToUpdate) {
        console.error(ErrorMessages[ErrorCodes.REACTION_NOT_FOUND]);
        throw new CustomError(ErrorCodes.REACTION_NOT_FOUND);
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      } else {
        console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_READ_ERROR);
      }
    }

    try {
      realm.write(() => {
        if (messageToUpdate) {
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

      if (!existingChat) {
        console.error(ErrorMessages[ErrorCodes.CHAT_NOT_FOUND]);
        throw new CustomError(ErrorCodes.CHAT_NOT_FOUND);
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      } else {
        console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_READ_ERROR);
      }
    }

    try {
      existingContact = realm
        .objects(REALM_SCHEMA_NAMES.CONTACT)
        .filtered(`theirDid == "${unpackedDidCommMessage.from}"`);

      if (existingContact.length === 0) {
        console.error(ErrorMessages[ErrorCodes.CONTACT_NOT_FOUND]);
        throw new CustomError(ErrorCodes.CONTACT_NOT_FOUND);
      }
    } catch (error) {
      if (error instanceof CustomError) {
        throw error;
      } else {
        console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
        throw new CustomError(ErrorCodes.REALM_READ_ERROR);
      }
    }

    let createdChat: any;

    try {
      if (!existingChat) {
        createdChat = realm.write(() => {
          return realm.create(REALM_SCHEMA_NAMES.CHAT, {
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
      // If the chat was created, delete it, if the message creation fails
      if (createdChat) {
        realm.write(() => {
          realm.delete(createdChat);
        });
      }
      console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], error);
      throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
    }
  }
};

export const deleteChat = async (realm: Realm, chatIdToDelete: string) => {
  let chatToDelete: any;
  let messagesToDelete: any;

  try {
    chatToDelete = realm.objectForPrimaryKey(
      REALM_SCHEMA_NAMES.CHAT,
      chatIdToDelete,
    );

    if (!chatToDelete) {
      console.error(ErrorMessages[ErrorCodes.CHAT_NOT_FOUND]);
      throw new CustomError(ErrorCodes.CHAT_NOT_FOUND);
    }
  } catch (error) {
    if (error instanceof CustomError) {
      throw error;
    } else {
      console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
      throw new CustomError(ErrorCodes.REALM_READ_ERROR);
    }
  }

  try {
    messagesToDelete = realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${chatIdToDelete}"`);

    if (messagesToDelete.length === 0) {
      console.error(ErrorMessages[ErrorCodes.MESSAGE_NOT_FOUND]);
      throw new CustomError(ErrorCodes.MESSAGE_NOT_FOUND);
    }
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
    throw new CustomError(ErrorCodes.REALM_READ_ERROR);
  }

  try {
    realm.write(() => {
      realm.delete(chatToDelete);
    });

    if (messagesToDelete.length > 0) {
      realm.write(() => {
        realm.delete(messagesToDelete);
      });
    }
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.REALM_DELETE_ERROR], error);
    throw new CustomError(ErrorCodes.REALM_DELETE_ERROR);
  }
};

export const deleteContact = async (realm: Realm, _id: string) => {
  let contactToDelete: any;

  try {
    contactToDelete = realm.objectForPrimaryKey(
      REALM_SCHEMA_NAMES.CONTACT,
      _id,
    );

    if (!contactToDelete) {
      console.error(ErrorMessages[ErrorCodes.CONTACT_NOT_FOUND]);
      throw new CustomError(ErrorCodes.CONTACT_NOT_FOUND);
    }
  } catch (error) {
    if (error instanceof CustomError) {
      throw error;
    } else {
      console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
      throw new CustomError(ErrorCodes.REALM_READ_ERROR);
    }
  }

  try {
    realm.write(() => {
      realm.delete(contactToDelete);
    });
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.REALM_DELETE_ERROR], error);
    throw new CustomError(ErrorCodes.REALM_DELETE_ERROR);
  }
};

export const startNewChat = async (
  realm: Realm,
  _id: string,
  navigation: any,
) => {
  let existingChat;

  try {
    existingChat = realm
      .objects(REALM_SCHEMA_NAMES.CHAT)
      .filtered(`ANY members == '${_id}'`);

    if (existingChat.length === 0) {
      console.error(ErrorMessages[ErrorCodes.CHAT_NOT_FOUND]);
      throw new CustomError(ErrorCodes.CHAT_NOT_FOUND);
    }
  } catch (error) {
    if (error instanceof CustomError) {
      throw error;
    } else {
      console.error(ErrorMessages[ErrorCodes.REALM_READ_ERROR], error);
      throw new CustomError(ErrorCodes.REALM_READ_ERROR);
    }
  }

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

    try {
      realm.write(() => {
        realm.create(REALM_SCHEMA_NAMES.CHAT, newChat);
      });

      navigation.navigate(SCREENS.CHAT, {
        chatId: newChat._id,
      });
    } catch (error) {
      console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], error);
      throw new CustomError(ErrorCodes.REALM_WRITE_ERROR);
    }
  }
};

export function generateMnemonic(): string {
  try {
    return bip39.generateMnemonic(128);
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.MNEMONIC_GENERATE_ERROR], error);
    throw new CustomError(ErrorCodes.MNEMONIC_GENERATE_ERROR);
  }
}

export function deriveKey(mnemonic: string): Uint8Array {
  let seed;

  try {
    seed = bip39.mnemonicToSeedSync(mnemonic);
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.MNEMONIC_TO_SEED_ERROR], error);
    throw new CustomError(ErrorCodes.MNEMONIC_TO_SEED_ERROR);
  }

  try {
    return Crypto.createHash('sha256').update(Buffer.from(seed)).digest();
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.MNEMONIC_DERIVE_ERROR], error);
    throw new CustomError(ErrorCodes.MNEMONIC_DERIVE_ERROR);
  }
}

export function validateMnemonic(mnemonic: string): boolean {
  try {
    return bip39.validateMnemonic(mnemonic);
  } catch (error) {
    console.error(ErrorMessages[ErrorCodes.MNEMONIC_VALIDATE_ERROR], error);
    throw new CustomError(ErrorCodes.MNEMONIC_VALIDATE_ERROR);
  }
}
