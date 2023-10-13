import { useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { generatePeerDid } from '~utils/cryptographyHelpers';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useSocketConnection } from '~providers/SocketConnectionProvider';

interface HandshakeMessage {
  did: string;
  publicKey: string;
  attributes?: {
    avatar: string;
    displayName: string;
  };
}

const useInitializeServerHandshake = () => {
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { walletRead, walletWrite, walletReady } = useWallet();

  useEffect(() => {
    if (walletReady && isSocketConnectionEstablished) {
      const serverAlreadyInitialized = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      });

      if (serverAlreadyInitialized[0]) {
        return;
      } else {
        const { did, privateKey, publicKey } = generatePeerDid();
        // 1. Klijent ce da proveri da li vec ima konekciju sa serverom u svom walletu.
        // 2. Ako nema, klijent ce da kreira novi did i javni kljuc i poslace ih serveru.
        // 3. Server ce da vrati svoj novokreirani did i svoj javni kljuc klijentu.
        // 4. Server i klijent ce upisati razmenjene didove i kljuceve u svoje wallet-e.
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, isSocketConnectionEstablished]);
};

export default useInitializeServerHandshake;
