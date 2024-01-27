import Crypto from 'react-native-quick-crypto';
import { x25519 } from '@noble/curves/ed25519';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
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

const convertKeyPairToJWK = (keyPair: StringKeyPair) => {
  const privateJWK = {
    kty: 'OKP',
    crv: 'X25519',
    d: keyPair.privateKey,
    x: keyPair.publicKey,
  };

  const publicJWK = {
    kty: 'OKP',
    crv: 'X25519',
    x: keyPair.publicKey,
  };

  return { privateJWK, publicJWK };
};

// TODO: This DID Doc should reside somewhere else (blockchain) in a template form and be pulled down, not generated on the fly
const constructDidDocument = (
  serverDid: string,
  verificationMaterialValue: any,
  myDidOrTheirDid?: string,
): DIDDoc => {
  if (myDidOrTheirDid) {
    return {
      did: myDidOrTheirDid,
      key_agreements: [`${myDidOrTheirDid}#key-1`],
      authentications: [`${myDidOrTheirDid}#key-1`],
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
              service_endpoint: 'http://192.168.1.196:3000', // TODO: See spec for this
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
    authentications: [`${serverDid}#key-1`],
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
            service_endpoint: 'http://192.168.1.196:3000', // TODO: See spec for this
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
  secretMaterialValue: any,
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

    const { privateJWK, publicJWK } = convertKeyPairToJWK(keyPair);
    const { publicJWK: serverPublicJWK } = convertKeyPairToJWK(serverKeyPair);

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
      null, // Signed by: (check this why it only works with null)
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

export const unpackMessage = async (
  encryptedMessage: any,
  myDid: string,
  theirDid: string,
  serverDid: string,
  keyPair: StringKeyPair,
  serverKeyPair: StringKeyPair,
) => {
  try {
    const { privateJWK, publicJWK } = convertKeyPairToJWK(keyPair);
    const { publicJWK: serverPublicJWK } = convertKeyPairToJWK(serverKeyPair);

    const myDidDoc = constructDidDocument(serverDid, publicJWK, myDid);
    const theirDidDoc = constructDidDocument(serverDid, publicJWK, theirDid);
    const serverDidDoc = constructDidDocument(serverDid, serverPublicJWK);

    const didSecrets = constructDidSecrets(myDid, privateJWK);

    const didResolver = new CustomDidResolver([
      myDidDoc,
      theirDidDoc,
      serverDidDoc,
    ]);
    const secretsResolver = new CustomSecretsResolver(didSecrets);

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
