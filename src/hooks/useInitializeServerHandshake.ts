import { useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import {
  generatePeerDid,
  encodeUInt8ArrayToBase64String,
  decodeBase64StringToUInt8Array,
} from '~utils/cryptographyHelpers';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';
import { useSocketConnection } from '~providers/SocketConnectionProvider';
import { useLoading } from '~providers/LoadingProvider';

interface HandshakeMessage {
  did: string;
  publicKey: string;
  attributes?: {
    avatar: string;
    displayName: string;
  };
}

const useInitializeServerHandshake = () => {
  const { setLoading } = useLoading();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { walletRead, walletWrite, walletReady } = useWallet();

  useEffect(() => {
    if (walletReady && isSocketConnectionEstablished) {
      // 1. Klijent ce da proveri da li vec ima konekciju sa serverom u svom walletu.
      setLoading(true);
      const serverAlreadyInitialized = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      });

      if (serverAlreadyInitialized[0]) {
        // 2.a. Ako ima, nastavi normalno koriscenje aplikacije.
        setLoading(false);
        return;
      } else {
        // 2.b. Ako nema, klijent ce da kreira novi did i javni kljuc i poslace ih serveru
        const { did, privateKey, publicKey } = generatePeerDid();

        const handshakeMessage: HandshakeMessage = {
          did,
          publicKey: encodeUInt8ArrayToBase64String(publicKey),
        };
        socket
          .timeout(500)
          .emit(MESSAGE_TYPES.HANDSHAKE_INIT, handshakeMessage);

        socket.on(MESSAGE_TYPES.HANDSHAKE_RETURN, (msg: any) => {
          console.log(
            'generated for server (handshake offer)',
            handshakeMessage,
          );
          console.log('received from server (handshake returned)', msg);
        });

        // 3. Server ce da vrati svoj novokreirani did i svoj javni kljuc klijentu
        // 4. Server i klijent ce upisati razmenjene didove i kljuceve u svoje wallet-e.
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, isSocketConnectionEstablished]);
};

export default useInitializeServerHandshake;
