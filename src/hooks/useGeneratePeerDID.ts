import { useEffect } from 'react';
import * as nacl from 'tweetnacl';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';
import { useAuth } from '~providers/AuthProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const useGeneratePeerDID = () => {
  const { authenticated, realm } = useAuth();

  useEffect(() => {
    if (realm && authenticated) {
      const existingKeyPair = realm.objects(REALM_SCHEMA_NAMES.KEY_PAIR);

      if (existingKeyPair.length > 0) {
        return;
      } else {
        const keyPair = nacl.sign.keyPair();
        const publicKeyMultihash = encodeMultihash(
          keyPair.publicKey,
          'sha2-256',
        );
        const base58PublicKeyMultihash = bs58.encode(publicKeyMultihash);
        const peerDID = 'did:peer:0z' + base58PublicKeyMultihash;

        realm?.write(() => {
          realm.create(REALM_SCHEMA_NAMES.KEY_PAIR, {
            _id: new Realm.BSON.ObjectId(),
            did: peerDID,
            publicKey: JSON.stringify(keyPair.publicKey),
            privateKey: JSON.stringify(keyPair.secretKey),
          });
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);
};

export default useGeneratePeerDID;
