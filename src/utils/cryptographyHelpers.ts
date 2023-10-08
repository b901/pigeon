import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';

export const hashValue = (value: string) => {
  return Crypto.createHash('sha256').update(value).digest('hex');
};

export const generateRandomBytes = (length: number) => {
  const randomBytes = Crypto.randomBytes(length);
  return new Uint8Array(randomBytes);
};

export const generatePeerDID = () => {
  try {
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
  } catch (error) {
    console.log('generatePeerDID error', error);
  }
};
