import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { btoa, atob } from 'react-native-quick-base64';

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
