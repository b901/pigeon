import Crypto from 'react-native-quick-crypto';
import { x25519 } from '@noble/curves/ed25519';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import { Message } from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver.ts';
import CustomSecretsResolver from '~utils/CustomSecretsResolver.ts';
import { REALM_SCHEMA_NAMES } from '~constants/keys.ts';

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
  } catch (err) {
    console.log(err);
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
  } catch (err) {
    console.log(err);
  }
};

export const sendMessage = async (
  realm: Realm,
  socketSendMessage: (message: any) => void,
  myDid: string,
  theirDid: string,
  chatId: string,
  text: string,
  attachments: Array<any> = [],
) => {
  const didCommMessage = {
    id: generateNewUUID(),
    typ: 'application/didcomm-plain+json',
    type: 'https://pigeonapp.org/protocol/didcomm/1.0/send-message',
    from: myDid,
    to: [theirDid],
    created_time: new Date().getTime(),
    body: { textMessage: text, chatId },
    attachments,
  };

  const messageForWallet = {
    _id: didCommMessage.id,
    chatId,
    didCommMessage,
    status: 'pending',
    isPinned: false,
  };

  const message = realm.write(() => {
    return realm.create(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);
  });

  if (message) {
    const packedMessage = await packMessage(
      didCommMessage,
      myDid,
      theirDid,
      realm,
    );

    const messageToSend = {
      packedMessage,
    };

    if (packedMessage) {
      try {
        socketSendMessage(messageToSend);

        realm.write(() => {
          const messageToUpdate = realm.objectForPrimaryKey(
            REALM_SCHEMA_NAMES.MESSAGE,
            messageForWallet._id,
          );
          if (messageToUpdate) {
            messageToUpdate.status = 'sent';
          }
        });
      } catch (e) {
        console.error('Failed to send message:', e);
      }
    }
  }
};

export const receiveMessage = async (
  message: any,
  realm: Realm,
  socketSendMessage: (message: any) => void,
) => {
  const unpackedDidCommMessage = await unpackMessage(message, realm);

  const repackedDidCommMessage = {
    id: unpackedDidCommMessage.id,
    typ: 'application/didcomm-plain+json',
    type: 'https://pigeonapp.org/protocol/didcomm/1.0/receive-message',
    from: unpackedDidCommMessage.from,
    to: unpackedDidCommMessage.to,
    created_time: unpackedDidCommMessage.createdTime,
    body: unpackedDidCommMessage.body,
    attachments: unpackedDidCommMessage.attachments,
  };

  if (unpackedDidCommMessage) {
    const messageForWallet = {
      _id: unpackedDidCommMessage.id,
      chatId: unpackedDidCommMessage.body.chatId,
      didCommMessage: repackedDidCommMessage,
      status: 'received',
      isPinned: false,
    };

    const writtenMessage = realm.write(() => {
      return realm.create(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);
    });

    console.log('writtenMessage', writtenMessage);

    if (writtenMessage && unpackedDidCommMessage) {
      const didCommMessage = {
        id: unpackedDidCommMessage.id,
        typ: 'application/didcomm-plain+json',
        type: 'https://pigeonapp.org/protocol/didcomm/1.0/status-message',
        from: unpackedDidCommMessage.to,
        to: [unpackedDidCommMessage.from],
        created_time: unpackedDidCommMessage.createdTime,
        body: { status: 'received' },
      };

      const packedMessage = await packMessage(
        didCommMessage,
        unpackedDidCommMessage.to, // myDid
        unpackedDidCommMessage.from, // theirDid
        realm,
      );

      console.log('packedMessage', packedMessage);
    }
  }
};
