import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import { exportJWK, JWK } from 'jose';
import {
  DIDDoc,
  Message,
  Secret,
} from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver.ts';
import CustomSecretsResolver from '~utils/CustomSecretsResolver.ts';

type StringKeyPair = {
  publicKey: string;
  privateKey: string;
};

type KeyPair = {
  publicKey: Uint8Array;
  privateKey: Uint8Array;
};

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

  // Step 2: Make the Base64 string URL-safe
  return base64String
    .replace(/\+/g, '-') // Replace '+' with '-'
    .replace(/\//g, '_') // Replace '/' with '_'
    .replace(/[=]+$/, ''); // Remove padding characters ('=')
};

export const decodeBase64StringToUInt8Array = (base64String: string) => {
  // Convert URL-safe base64 to regular base64
  let regularBase64 = base64String
    .replace(/-/g, '+') // Replace '-' with '+'
    .replace(/_/g, '/'); // Replace '_' with '/'

  while (regularBase64.length % 4 !== 0) {
    regularBase64 += '='; // Add '=' padding characters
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

export const generatePeerDid = (): GeneratePeerDid => {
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

const convertToKeyObject = (
  privateKeyBase64: string,
  publicKeyBase64: string,
) => {
  const privateKeyObject = {
    kty: 'OKP',
    crv: 'Ed25519',
    d: privateKeyBase64,
    x: publicKeyBase64,
  };

  const publicKeyObject = {
    kty: 'OKP',
    crv: 'Ed25519',
    x: publicKeyBase64,
  };

  return { privateKeyObject, publicKeyObject };
};

const convertKeyPairToJWK = async (keyPair: StringKeyPair) => {
  const { privateKeyObject, publicKeyObject } = convertToKeyObject(
    keyPair.privateKey,
    keyPair.publicKey,
  );

  // const privateJWK = await exportJWK(privateKeyObject);
  // const publicJWK = await exportJWK(publicKeyObject);

  return { privateJWK: privateKeyObject, publicJWK: publicKeyObject };
};

// TODO: This DID Doc should reside somewhere else (blockchain) in a template form and be pulled down, not generated on the fly
const constructDidDocument = (
  serverDid: string,
  verificationMaterialValue: JWK,
  myDidOrTheirDid?: string,
): DIDDoc => {
  if (myDidOrTheirDid) {
    return {
      did: myDidOrTheirDid,
      key_agreements: [`${myDidOrTheirDid}#key-1`],
      authentications: [`${myDidOrTheirDid}#key-1,`],
      verification_methods: [
        {
          id: `${myDidOrTheirDid}#key-1`,
          type: 'JsonWebKey2020',
          controller: `${myDidOrTheirDid}#key-1`,
          verification_material: {
            format: 'JWK',
            value: verificationMaterialValue,
          },
        },
      ],
      services: [
        {
          id: `${myDidOrTheirDid}#didcomm-1`,
          kind: {
            DIDCommMessaging: {
              service_endpoint: 'http://192.168.1.196:3000', // TODO: Server address instead of this placeholder
              accept: ['didcomm/v2'],
              routing_keys: [`${serverDid}#key-1`],
            },
          },
        },
      ],
    };
  }

  return {
    did: serverDid,
    key_agreements: [`${serverDid}#key-1`],
    verification_methods: [
      {
        id: `${serverDid}#key-1`,
        type: 'JsonWebKey2020',
        controller: `${serverDid}#key-1`,
        verification_material: {
          format: 'JWK',
          value: verificationMaterialValue,
        },
      },
    ],
    services: [
      {
        id: `${serverDid}#didcomm-1`,
        kind: {
          DIDCommMessaging: {
            service_endpoint: 'https://example-didcomm.com/mediator', // TODO: Server address instead of this placeholder
            accept: ['didcomm/v2'],
            routing_keys: [],
          },
        },
      },
    ],
  };
};

const constructDidSecrets = (
  myDid: string,
  secretMaterialValue: JWK,
): Secret[] => {
  return [
    {
      id: `${myDid}#key-1`,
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
  serverDid: string,
  keyPair: StringKeyPair,
  serverKeyPair: StringKeyPair,
) => {
  try {
    const newMessageObject = new Message(message);

    const { privateJWK, publicJWK } = await convertKeyPairToJWK(keyPair);
    const { publicJWK: serverPublicJWK } = await convertKeyPairToJWK(
      serverKeyPair,
    );

    const myDidDoc = constructDidDocument(serverDid, publicJWK, myDid);
    const theirDidDoc = constructDidDocument(serverDid, publicJWK, theirDid);
    const serverDidDoc = constructDidDocument(serverDid, serverPublicJWK);

    const didSecrets = constructDidSecrets(myDid, privateJWK);

    // TODO: In production level app, we should probably include DID document constructors and wallet in the CustomDidResolver
    //       and DID secrets constructors and wallet in the CustomSecretsResolver and not worry about passing them in as arguments.
    //       For now, we're passing them in as arguments to keep things simple and transparent.
    const didResolver = new CustomDidResolver([
      myDidDoc,
      theirDidDoc,
      serverDidDoc,
    ]);
    const secretsResolver = new CustomSecretsResolver(didSecrets);

    const [encryptedMsg] = await newMessageObject.pack_encrypted(
      theirDid, // To:
      myDid, // From:
      myDid, // Signed by:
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
