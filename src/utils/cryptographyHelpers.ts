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
  walletRead: any,
) => {
  try {
    const newMessageObject = new Message(message);

    const didResolver = new CustomDidResolver(walletRead);
    const secretsResolver = new CustomSecretsResolver(walletRead);

    const [encryptedMsg] = await newMessageObject.pack_encrypted(
      theirDid, // To
      myDid, // From
      null, // Signed by TODO: (check this why it only works with null)
      didResolver,
      secretsResolver,
      {
        forward: true, // Needs to be true if we have a mediator
      },
    );

    console.log('encryptedMsg', encryptedMsg);

    return encryptedMsg;
  } catch (err) {
    console.log(err);
  }
};

export const sendMessage = async (
  walletRead: (schema: string, data: any) => any,
  walletWrite: (schema: string, data: any) => any,
  socket: Socket,
  myDid: string,
  theirDid: string,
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
    didCommMessage,
    status: 'pending',
    isPinned: false,
  };

  // walletWrite(REALM_SCHEMA_NAMES.MESSAGE, messageForWallet);

  // const packedMessage = await packMessage(
  //   didCommMessage,
  //   myDid,
  //   theirDid,
  //   walletRead,
  // );

  await unpackMessage('', walletRead);
};

export const unpackMessage = async (
  encryptedMessage: any,
  walletRead: (schema: string, data: any) => any,
) => {
  const testEncryptedMsg = JSON.stringify({
    ciphertext:
      '5GWdTdT8DMW6EynZWiBx-z9vCFNF2VBMgNzTMNEctqExAgSN5ZzVPORcMrAe3zSTpn-Yza9X188tXnlGZvDMuW4U9Inmsj30oOM7fX20dVs1u2MQr63uM4bdL2JU_RAf6LRlHscM9j78GH-u1SE66JMe-eTB5h9EM0Gz5Q9IdSziP-TyqdCSyjTiSFWceJbaortqTcEQpz6U-RhIGLj9cScOifOvNUSRwbF5zCe6i-zaVIg6l8UqTRLFVUNAC6WoNu8OiIYSiP8kFVfqOb-HPZ9c7FKz7asyNU5qTb6ecvLhhzz48h1d0npF7DWO_obZXKI2qhQNK4eR5L3IuFyE_6T0jrhLxt6G-Tix4WhnmXSRSlERBbwpwGJo3YpTXHK2qzFsieTdyLrwsEoLRvhhbjixTIVV1RAJLAGcAZodPw-u1y6G8qtr5lqzgB4_56D8YfGFHPBMbfh1Y_StvF-VY4cUAURuNbHyveDIMK7I769aGfPkjxiZJ99IhPQeVvKh',
    iv: 'KV-lmZ8rJuf14meUGARukQ',
    protected:
      'eyJlcGsiOnsia3R5IjoiT0tQIiwiY3J2IjoiWDI1NTE5IiwieCI6ImJ6RzU3T0dfbUU3ak1heFNEcHBBOHc2Q1prTzRlbmU3bEF1QWFrV3FTM2sifSwiYXB2IjoiYzdpVHZLY1FBSmRqbnV5SlVsRzM5VnF3TlN1Z0E0V2NjQXJUQmZkbUV2byIsInNraWQiOiJkaWQ6cGVlcjowelFtZVJpSmFtR0xSMWY0UncxaWQ2N1hzbmpVVVZHUW5DeTFWRzRqMlRodE1wRzIja2V5LTEiLCJhcHUiOiJaR2xrT25CbFpYSTZNSHBSYldWU2FVcGhiVWRNVWpGbU5GSjNNV2xrTmpkWWMyNXFWVlZXUjFGdVEza3hWa2MwYWpKVWFIUk5jRWN5STJ0bGVTMHgiLCJ0eXAiOiJhcHBsaWNhdGlvblwvZGlkY29tbS1lbmNyeXB0ZWQranNvbiIsImVuYyI6IkEyNTZDQkMtSFM1MTIiLCJhbGciOiJFQ0RILTFQVStBMjU2S1cifQ',
    recipients: [
      {
        encrypted_key:
          'ifQY2W5HJa3Rjws8LrGf4MtIgI5oe_0emxx5pO9zyl46JQ8l76f_SOnGAdQdkeB9PMpjRxtjHNEEBuxwu1QqvgfJNQEOf1tm',
        header: {
          kid: 'did:peer:0zQmfZYayL3sNRcgE84BwrEfKLANs5eN1PFuU9FiefsGAnQ5#key-1',
        },
      },
    ],
    tag: 'O74vwD6uE_sVrkYV0c3pDJTf6qm6sTj3O7YmIv9GPZQ',
  });

  try {
    const didResolver = new CustomDidResolver(walletRead);
    const secretsResolver = new CustomSecretsResolver(walletRead);

    const [decryptedMessage] = await Message.unpack(
      testEncryptedMsg,
      didResolver,
      secretsResolver,
      {},
    );

    console.log('decryptedMessage', decryptedMessage);

    return decryptedMessage;
  } catch (err) {
    console.log(err);
  }
};
