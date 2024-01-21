import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import { exportJWK, JWK } from 'jose';
import { Message } from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver.ts';
import CustomSecretsResolver from '~utils/CustomSecretsResolver.ts';
import { stringify } from 'react-native-uuid/dist/stringify';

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

const convertKeyPairToJWK = async (keyPair: KeyPair) => {
  const privateJWK = await exportJWK(keyPair.privateKey);
  const publicJWK = await exportJWK(keyPair.publicKey);

  return { privateJWK, publicJWK };
};

// TODO: This DID Doc should reside somewhere else (blockchain) in a template form and be pulled down, not generated on the fly
const constructDidDocument = (
  serverDid: string,
  verificationMaterialValue: JWK,
  myDidOrTheirDid?: string,
) => {
  if (myDidOrTheirDid) {
    return {
      did: myDidOrTheirDid,
      key_agreements: [`${myDidOrTheirDid}#key-1`],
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
      service: [
        {
          id: `${myDidOrTheirDid}#didcomm-1`,
          type: 'DIDCommMessaging',
          serviceEndpoint: {
            uri: 'https://example-didcomm.com/mediator', // TODO: Server address instead of this placeholder
            accept: ['didcomm/v2'],
            routingKeys: [`${serverDid}#key-1`],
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
    service: [
      {
        id: `${serverDid}#didcomm-1`,
        type: 'DIDCommMessaging',
        serviceEndpoint: {
          uri: 'https://example-didcomm.com/mediator', // TODO: Server address instead of this placeholder
          accept: ['didcomm/v2'],
          routingKeys: [],
        },
      },
    ],
  };
};

const constructDidSecrets = (myDid: string, secretMaterialValue: JWK) => {
  return [
    {
      id: `${myDid}#key-ed25519-1`,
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
  keyPair: { publicKey: Uint8Array; privateKey: Uint8Array },
  serverKeyPair: { publicKey: Uint8Array; privateKey: Uint8Array },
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

    console.log('didResolver', JSON.stringify(didResolver));
    console.log('secretsResolver', JSON.stringify(secretsResolver));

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
