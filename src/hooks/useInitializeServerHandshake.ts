import { useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import uuid from 'react-native-uuid';
import {
  generatePeerDid,
  encodeUInt8ArrayToBase64String,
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
      setLoading(true);
      const serverAlreadyInitialized = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      });

      if (serverAlreadyInitialized[0]) {
        setLoading(false);
        return;
      } else {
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

          const serverContact = {
            _id: uuid.v4(),
            myDid: did,
            theirDid: msg.did,
            myPublicKey: handshakeMessage.publicKey,
            theirPublicKey: msg.publicKey,
            privateKey: encodeUInt8ArrayToBase64String(privateKey),
            isServer: true,
            displayName: 'server',
          };

          walletWrite(REALM_SCHEMA_NAMES.CONTACT, serverContact);
          setLoading(false);
        });
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, isSocketConnectionEstablished]);
};

export default useInitializeServerHandshake;
