import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import { exportJWK, JWK } from 'jose';
import { Message } from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver.ts';

interface IKeyPair {
  publicKey: Uint8Array;
  privateKey: Uint8Array;
}

interface IGeneratePeerDid {
  did: string;
  publicKey: Uint8Array;
  privateKey: Uint8Array;
}

export const generateNewUUID = (): string => {
  return new Realm.BSON.UUID().toString();
};

export const encodeUInt8ArrayToBase64String = (arr: Uint8Array) => {
  return btoa(String.fromCharCode(...arr));
};

export const decodeBase64StringToUInt8Array = (base64String: string) => {
  return new Uint8Array(
    atob(base64String)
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

export const generatePeerDid = (): IGeneratePeerDid => {
  const keyPair = nacl.sign.keyPair();
  const publicKeyMultihash = encodeMultihash(keyPair.publicKey, 'sha2-256');
  const base58PublicKeyMultihash = bs58.encode(publicKeyMultihash);

  const did = 'did:peer:0z' + base58PublicKeyMultihash;
  const publicKey = keyPair.publicKey;
  const privateKey = keyPair.secretKey;

  return {
    did,
    publicKey,
    privateKey,
  };
};

const convertKeyPairToJWK = async (keyPair: IKeyPair) => {
  const privateJWK = await exportJWK(keyPair.privateKey);
  const publicJWK = await exportJWK(keyPair.publicKey);

  return { privateJWK, publicJWK };
};

const constructDidDocument = (
  myDid: string,
  verificationMaterialValue: JWK,
) => {
  return {
    did: myDid,
    key_agreements: [
      'did:example:alice#key-x25519-not-in-secrets-1',
      'did:example:alice#key-x25519-1',
      'did:example:alice#key-p256-1',
      'did:example:alice#key-p521-1',
    ],
    authentications: [
      'did:example:alice#key-1',
      'did:example:alice#key-2',
      'did:example:alice#key-3',
    ],
    verification_methods: [
      {
        id: 'did:example:alice#key-x25519-1',
        type: 'JsonWebKey2020',
        controller: 'did:example:alice#key-x25519-1',
        verification_material: {
          format: 'JWK',
          value: verificationMaterialValue,
        },
      },
    ],
    services: [],
  };
};

const constructDidSecrets = (secretMaterialValue: JWK) => {
  return [
    {
      id: 'did:example:alice#key-1',
      type: 'JsonWebKey2020',
      secret_material: {
        format: 'JWK',
        value: secretMaterialValue,
      },
    },
  ];
};

export const packMessage = async (
  message: any,
  myDid: string,
  theirDid: string,
  keyPair: { publicKey: Uint8Array; privateKey: Uint8Array },
) => {
  const newMessageObject = new Message(message);
  const { privateJWK, publicJWK } = await convertKeyPairToJWK(keyPair);

  const didDocument = constructDidDocument(myDid, publicJWK);
  const didSecrets = constructDidSecrets(privateJWK);

  const didResolver = new CustomDidResolver([didDocument]);
  const secretsResolver = new CustomDidResolver(didSecrets);

  const [encryptedMsg, encryptMetadata] = await newMessageObject.pack_encrypted(
    theirDid,
    myDid,
    myDid,
    didResolver,
    secretsResolver,
    {
      forward: false, // TODO: should be true by default
    },
  );

  console.log('encryptedMsg', encryptedMsg);

  return encryptedMsg;
};
