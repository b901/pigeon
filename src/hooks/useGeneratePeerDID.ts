import { useEffect, useState } from 'react';
import * as nacl from 'tweetnacl';
import { encode as encodeMultihash } from 'multihashes';
import bs58 from 'bs58';

const useGeneratePeerDID = () => {
  const [peerDID, setPeerDID] = useState('');

  useEffect(() => {
    // Generate a new key pair.
    const keyPair = nacl.sign.keyPair();

    // Calculate the multihash of the public key.
    const publicKeyMultihash = encodeMultihash(keyPair.publicKey, 'sha2-256');

    // Encode the multihash in base58.
    const base58PublicKeyMultihash = bs58.encode(publicKeyMultihash);

    // Construct the Peer DID.
    const generatedPeerDID = 'did:peer:0z' + base58PublicKeyMultihash;

    setPeerDID(generatedPeerDID);
  }, []);

  return peerDID;
};

export default useGeneratePeerDID;
