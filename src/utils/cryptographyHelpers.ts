import Crypto from 'react-native-quick-crypto';
import { x25519 } from '@noble/curves/ed25519';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import { Message } from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver.ts';
import CustomSecretsResolver from '~utils/CustomSecretsResolver.ts';
import { Socket } from 'socket.io-client';
import { REALM_SCHEMA_NAMES, SOCKET_MESSAGE_TYPES } from '~constants/keys.ts';

type GeneratePeerDid = {
  did: string;
  publicKey: Uint8Array;
  privateKey: Uint8Array;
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
  walletRead: any,
) => {
  try {
    const newMessageObject = new Message(message);

    const didResolver = new CustomDidResolver(walletRead);
    const secretsResolver = new CustomSecretsResolver(walletRead);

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
  } catch (err) {
    console.log(err);
  }
};

export const unpackMessage = async (
  encryptedMessage: string,
  walletRead: ({
    schema,
    filtered,
  }: {
    schema: string;
    filtered: string;
  }) => any,
) => {
  try {
    const didResolver = new CustomDidResolver(walletRead);
    const secretsResolver = new CustomSecretsResolver(walletRead);

    const [decryptedMessage] = await Message.unpack(
      encryptedMessage,
      didResolver,
      secretsResolver,
      {},
    );

    return decryptedMessage;
  } catch (err) {
    console.log(err);
  }
};

export const sendMessage = async (
  walletRead: ({
    schema,
    filtered,
    sorted,
  }: {
    schema: string;
    filtered: string;
    sorted?: string;
  }) => any,
  walletWrite: (schema: string, data: any) => any,
  socket: Socket,
  myDid: string,
  theirDid: string,
  chatId: string,
  text: string,
  image?: string,
) => {
  const didCommMessage = {
    id: generateNewUUID(),
    typ: 'application/didcomm-plain+json',
    type: 'https://pigeonapp.org/protocol/didcomm/1.0/send-message',
    from: myDid,
    to: [theirDid],
    created_time: new Date().getTime(),
    body: { textMessage: text },
    attachments: image
      ? [
          {
            id: generateNewUUID(),
            description: 'Base64 encoded image',
            data: {
              base64: image,
            },
          },
        ]
      : [],
  };

  const messageForWallet = {
    _id: generateNewUUID(),
    chatId,
    didCommMessage,
    status: 'pending',
    isPinned: false,
  };

  const message = walletWrite(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);

  if (message) {
    const packedMessage = await packMessage(
      didCommMessage,
      myDid,
      theirDid,
      walletRead,
    );

    const messageToSend = {
      packedMessage,
      senderMessageId: messageForWallet._id, // Used to update message status when the receiver receives the message.
    };

    if (packedMessage) {
      socket.emit(SOCKET_MESSAGE_TYPES.CHAT_MESSAGE, messageToSend);
    }
  }
};

export const receiveMessage = async (
  message: any,
  walletRead: ({
    schema,
    filtered,
  }: {
    schema: string;
    filtered: string;
  }) => any,
  walletWrite: (schema: string, data: any) => any,
  socket: Socket,
  chatId: string,
) => {
  const { senderMessageId, packedMessage } = message;

  const didCommMessage = await unpackMessage(packedMessage, walletRead);

  // Here, we are emitting a message received event to the sender of the message,
  // to update the status of the message in their wallet (checkmarks).
  socket.emit(SOCKET_MESSAGE_TYPES.MESSAGE_RECEIVED, {
    senderMessageId,
  });

  const messageForWallet = {
    _id: generateNewUUID(),
    chatId,
    didCommMessage,
    status: 'received',
    isPinned: false,
  };

  return walletWrite(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);
};
