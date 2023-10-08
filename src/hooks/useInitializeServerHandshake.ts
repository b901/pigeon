import { useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { generatePeerDID } from '~utils/cryptographyHelpers';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

interface HandshakeMessage {
  did: string;
  publicKey: string;
  attributes?: {
    avatar: string;
    displayName: string;
  };
}

const useInitializeServerHandshake = () => {
  const [websocketInitialized, setWebsocketInitialized] = useState(false);
  const { walletRead, walletWrite, walletReady } = useWallet();

  useEffect(() => {
    if (!websocketInitialized) {
      setWebsocketInitialized(true);
    }

    if (walletReady) {
      const serverAlreadyInitialized = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      });

      if (serverAlreadyInitialized[0]) {
        return;
      } else {
        const { did, privateKey, publicKey } = generatePeerDID();
        // 2. Razmeni sa serverom.
        // 3. Sacuvaj server kontakt u wallet-u.
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);
};

export default useInitializeServerHandshake;
