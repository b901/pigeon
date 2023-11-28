import { useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import useSocket from '~hooks/useSocket';
import {
  generatePeerDid,
  encodeUInt8ArrayToBase64String,
  generateNewUUID,
} from '~utils/cryptographyHelpers';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';

const useInitializeServerHandshake = () => {
  const { disconnectSocket, connectSocket } = useSocket();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const [clientDidForServer, setClientDidForServer] = useState('');

  useEffect(() => {
    if (walletReady) {
      const serverConnection = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0];

      if (!serverConnection) {
        const socket = connectSocket();

        const { did, privateKey, publicKey } = generatePeerDid();

        const handshakeMessage: any = {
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

          const writtenContact = walletWrite(
            REALM_SCHEMA_NAMES.CONTACT,
            serverContact,
          );

          if (writtenContact._id) {
            disconnectSocket(socket);
            setClientDidForServer(did);
          }
        };

        socket
          ?.timeout(500)
          .emit(MESSAGE_TYPES.SERVER_HANDSHAKE_OFFER, handshakeMessage);

        socket?.on(
          MESSAGE_TYPES.SERVER_HANDSHAKE_ACCEPT,
          handleHandshakeResponse,
        );

        return () => {
          socket?.off(MESSAGE_TYPES.SERVER_HANDSHAKE_ACCEPT);
        };
      } else {
        setClientDidForServer(serverConnection.myDid);
      }
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return {
    clientDidForServer,
  };
};

export default useInitializeServerHandshake;
