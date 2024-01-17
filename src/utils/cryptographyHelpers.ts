import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';
import { exportJWK, JWK } from 'jose';
import { Message } from '@sicpa_open_source/didcomm-react-native';
import CustomDidResolver from '~utils/CustomDidResolver.ts';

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

const constructDidDocument = (
  myDid: string,
  theirDid: string,
  serverDid: string,
  verificationMaterialValue: JWK,
) => {
  return {
    did: myDid,
    key_agreements: [`${myDid}#key-1`],
    verification_methods: [
      {
        id: `${myDid}#key-1`,
        type: 'JsonWebKey2020',
        controller: `${myDid}#key-1`,
        verification_material: {
          format: 'JWK',
          value: verificationMaterialValue,
        },
      },
    ],
    service: [
      {
        id: `${myDid}#didcomm-1`,
        type: 'DIDCommMessaging',
        serviceEndpoint: {
          uri: 'https://example-didcomm.com/mediator', // TODO: Server address
          accept: ['didcomm/v2'],
          routingKeys: [`${serverDid}#key-1`], // TODO: This should be empty array on the server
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
  keyPair: { publicKey: Uint8Array; privateKey: Uint8Array },
) => {
  const newMessageObject = new Message(message);
  const { privateJWK, publicJWK } = await convertKeyPairToJWK(keyPair);

  const didDocument = constructDidDocument(myDid, publicJWK);
  const didSecrets = constructDidSecrets(myDid, privateJWK);

  const didResolver = new CustomDidResolver([didDocument]);
  const secretsResolver = new CustomDidResolver(didSecrets);

  const [encryptedMsg, encryptMetadata] = await newMessageObject.pack_encrypted(
    theirDid, // To:
    myDid, // From:
    myDid, // Signed by:
    didResolver,
    secretsResolver,
    {
      forward: false, // TODO: should be true by default
    },
  );

  console.log('encryptedMsg', encryptedMsg);

  return encryptedMsg;
};

// const porukaZaServer = {
//   fromDid: '',
//   toDid: '',
//   _id: '',
//   messageForClient: 'encryptovano sranje za Darka',
// };
//
// const msg = new Message({
//   id: '1234567890', // uuid
//   typ: 'application/didcomm-plain+json',
//   type: 'https://mojsajt.com/secure-chat/1.0/send-message', // TODO: negde napisati definiciju ovog protokola za pigeon i postaviti na net (github recimo)
//   from: 'did:example:alice',
//   to: ['did:example:bob'], // korisno za grupni chat (array)
//   created_time: 1516269022,
//   expires_time: 1516385931, // korisno za vanishing mode
//   body: {}, // moze biti bilo sta json
//   attachments: [],
// });
//
// const pera = {
//   'type': '<sometype>',
//   'to': [
//   'did:example:mediator'
// ],
//   body: {
//   'attachment_id': '1',
//     encrypted_details: {
//     'id': 'x',
//       'encrypted_to': '',
//       'other_details': 'about attachment'
//     },
//   },
//   attachments: [
//     {
//     'id': '1',
//     'description': 'example b64 encoded attachment',
//       data: {
//       'base64': 'WW91ciBob3ZlcmNyYWZ0IGlzIGZ1bGwgb2YgZWVscw=='
//       },
//     },
//     {
//     'id': '2',
//     'description': 'example linked attachment',
//       data: {
//       'hash': '<multi-hash>',
//         links: ['https://path/to/resource'],
//       },
//     },
//   },
//   {
//     'id': 'x',
//     'description': 'example encrypted DIDComm message as attachment',
//     'media_type': 'application/didcomm-encrypted+json',
//       data: {
//         json: {
//           //jwe json structure
//         },
//       },
//     },
//   ],
// };
