import { useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import {
  generatePeerDid,
  encodeUInt8ArrayToBase64String,
  generateNewUUID,
} from '~utils/cryptographyHelpers';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';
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
      const serverAlreadyInitialized = !!walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0];

      if (serverAlreadyInitialized) {
        return;
      } else {
        const { did, privateKey, publicKey } = generatePeerDid();

        const handshakeMessage: HandshakeMessage = {
          did,
          publicKey: encodeUInt8ArrayToBase64String(publicKey),
        };

        const handleHandshakeResponse = (msg: any) => {
          const serverContact = {
            _id: generateNewUUID(),
            myDid: did,
            theirDid: msg.did,
            myPublicKey: handshakeMessage.publicKey,
            theirPublicKey: msg.publicKey,
            privateKey: encodeUInt8ArrayToBase64String(privateKey),
            isServer: true,
            status: 'completed',
          };

          walletWrite(REALM_SCHEMA_NAMES.CONTACT, serverContact);
        };

        socket
          .timeout(500)
          .emit(MESSAGE_TYPES.SERVER_HANDSHAKE_OFFER, handshakeMessage);

        socket.on(
          MESSAGE_TYPES.SERVER_HANDSHAKE_ACCEPT,
          handleHandshakeResponse,
        );

        return () => {
          socket.off(MESSAGE_TYPES.SERVER_HANDSHAKE_ACCEPT);
        };
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, isSocketConnectionEstablished]);
};

export default useInitializeServerHandshake;
