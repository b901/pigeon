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
      'Il3OpV0FDIXOiXDxbKC7Zc27cBzl6nEvqt6Qsby74GbsFaZar4zZueBagBflaBF7krnOHBtJuGeYiuew02l9stwpQBgyA2ww6F5e72L8k5WGE7Qp3cERVqlbXOp1kP5sX1zC6nQN8qpmi7R2Iu6njz_VDyScKYeJKxi7eHdUEMsNNHGh6F3fg-UQ5g3Z8ywPSuBAURvOebU96olYYuH6POjCnikw2aOH0YwxgfdZoXxW2d7ByLDo76GFqZulb3d8nVbiuZ0BQ1F6LLJMzuNi824vEh2JVqFcWBEtne_WfYk3L4ySHWhvAvTDuIH0KY_L-3YWVZ-P2hVaEpPzqVajiUPks4h8wzoNCgRJ3PLqmbtFbL6JGUKuCGwNaQ2lI_P-B3EYqV95HYtHQxH--8x9fupzF-q8gXaBreSHgGF0RoiwIO6YeQ2JFPal94yxhnMK1y1vENSUgiExy1oF80laVcxotRxy0H1ggTryg-_4LKHLOfYcfIA19RrwjaEfVNo9',
    iv: 'xSnU48ObSC5hXMZgRXkOhg',
    protected:
      'eyJlcGsiOnsia3R5IjoiT0tQIiwiY3J2IjoiWDI1NTE5IiwieCI6InFEVmN6Skl6NjdTeHFGTEh1eXJGWm1ic2lhSWh4cWVZLU1YMUlnTEJLUmMifSwiYXB2IjoiYkNSNkVXM3dSYWpCZENSYVNCcXQ2VzN6aXA4bVExQWJDSGV0QmJSTDI4WSIsInNraWQiOiJkaWQ6cGVlcjowelFtUmQxN1JCR1hkeG5FOWpoZ05zaHVjeERkdWRBZWVDVmZwWmtmUmNZYUVxc0Mja2V5LTEiLCJhcHUiOiJaR2xrT25CbFpYSTZNSHBSYlZKa01UZFNRa2RZWkhodVJUbHFhR2RPYzJoMVkzaEVaSFZrUVdWbFExWm1jRnByWmxKaldXRkZjWE5ESTJ0bGVTMHgiLCJ0eXAiOiJhcHBsaWNhdGlvblwvZGlkY29tbS1lbmNyeXB0ZWQranNvbiIsImVuYyI6IkEyNTZDQkMtSFM1MTIiLCJhbGciOiJFQ0RILTFQVStBMjU2S1cifQ',
    recipients: [
      {
        encrypted_key:
          'oGqceKeDIp-UUtZpb_njFglc019tKKxA67mEkwSuF8CYlPkLwo2Cpw-Ul-u1FqJem6u4R1bsQDBLJsTIy27R9N_EieRXubrY',
        header: {
          kid: 'did:peer:0zQmUhjXAXAQMiNCNoEhAxgKqyNxmFLU7TjAaf6SuAPAVHku#key-1',
        },
      },
    ],
    tag: 'AeIC7Rs1px-yN7tAxIkyuqAD-aIPFrb9geUwOcD3Co8',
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

    return decryptedMessage;
  } catch (err) {
    console.log(err);
  }
};
