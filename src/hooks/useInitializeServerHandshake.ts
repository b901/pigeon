import { useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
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
      const serverAlreadyInitialized = !!walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0];

      if (serverAlreadyInitialized) {
        setLoading(false);
        return;
      } else {
        const { did, privateKey, publicKey } = generatePeerDid();

        const handshakeMessage: HandshakeMessage = {
          did,
          publicKey: encodeUInt8ArrayToBase64String(publicKey),
        };

        const handleHandshakeResponse = (msg: any) => {
          const serverContact = {
            _id: new Realm.BSON.UUID().toString(),
            myDid: did,
            theirDid: msg.did,
            myPublicKey: handshakeMessage.publicKey,
            theirPublicKey: msg.publicKey,
            privateKey: encodeUInt8ArrayToBase64String(privateKey),
            isServer: true,
            status: 'completed',
          };

          walletWrite(REALM_SCHEMA_NAMES.CONTACT, serverContact);
          setLoading(false);
        };

        socket
          .timeout(500)
          .emit(MESSAGE_TYPES.SERVER_HANDSHAKE_OFFER, handshakeMessage);

        socket.on(
          MESSAGE_TYPES.SERVER_HANDSHAKE_ACCEPT,
          handleHandshakeResponse,
        );

        return () => {
          socket.off(
            MESSAGE_TYPES.SERVER_HANDSHAKE_ACCEPT,
            handleHandshakeResponse,
          );
        };
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, isSocketConnectionEstablished]);
};

export default useInitializeServerHandshake;
