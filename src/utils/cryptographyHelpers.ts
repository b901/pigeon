import Crypto from 'react-native-quick-crypto';
import * as nacl from 'tweetnacl';
import Realm from 'realm';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

export const hashValue = (value: string) => {
  return Crypto.createHash('sha256').update(value).digest('hex');
};

export const generateRandomBytes = (length: number) => {
  const randomBytes = Crypto.randomBytes(length);
  return new Uint8Array(randomBytes);
};

export const generatePeerDID = async ({
  walletRead,
  walletWrite,
}: {
  walletRead: any;
  walletWrite: any;
}) => {
  try {
    const existingKeyPair = await walletRead(REALM_SCHEMA_NAMES.KEY_PAIR);

    if (existingKeyPair?.length > 0) {
      return;
    } else {
      const keyPair = nacl.sign.keyPair();
      const publicKeyMultihash = encodeMultihash(keyPair.publicKey, 'sha2-256');
      const base58PublicKeyMultihash = bs58.encode(publicKeyMultihash);
      const peerDID = 'did:peer:0z' + base58PublicKeyMultihash;

      await walletWrite(REALM_SCHEMA_NAMES.KEY_PAIR, {
        _id: new Realm.BSON.ObjectId(),
        did: peerDID,
        publicKey: JSON.stringify(keyPair.publicKey),
        privateKey: JSON.stringify(keyPair.secretKey),
      });
    }
  } catch (error) {
    console.log('generatePeerDID error', error);
  }
};
