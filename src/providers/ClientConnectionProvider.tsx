import React, { createContext, useContext, useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';
import { useNavigation } from '@react-navigation/native';
import SCREENS from '~constants/screens';
import { generateNewUUID } from '~utils/cryptographyHelpers';
import useSocket from '~hooks/useSocket';

const ClientConnectionContext = createContext<any>(null);

const ClientConnectionProvider: React.FC<any> = ({ children }) => {
  const { walletWrite, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished, disconnectSocket } =
    useSocket();
  const navigation = useNavigation<any>();

  useEffect(() => {
    if (isSocketConnectionEstablished && walletReady) {
      socket.on(MESSAGE_TYPES.CLIENT_CONNECTION_COMPLETED, (msg: any) => {
        if (msg) {
          const contactToUpdate = {
            _id: msg.connectionOfferId || msg.connectionAcceptanceId,
            theirDid: msg.did,
            theirPublicKey: msg.publicKey,
            avatar: msg.avatar,
            displayName: msg.displayName,
            createdAt: msg.createdAt,
            status: 'connected',
            serverContactId: msg.serverContactId, // Koristi se za brisanje writtenContactAddress iz baze kad jedan od korisnika obrise kontakt
            isNew: true,
          };

          const writtenContact = walletWrite(
            REALM_SCHEMA_NAMES.CONTACT,
            contactToUpdate,
          );

          const newChatId = generateNewUUID();

          const newChat = {
            _id: newChatId,
            members: [writtenContact],
            messages: [],
            isNew: true,
            isMuted: false,
            isHidden: false,
            isPinned: false,
            isMarkedAsUnread: false,
          };

          const writtenChat = walletWrite(REALM_SCHEMA_NAMES.CHAT, newChat);

          if (writtenChat) {
            disconnectSocket();
            navigation.navigate(SCREENS.CONNECTION_ESTABLISHED, {
              avatar: msg.avatar,
              displayName: msg.displayName,
              createdAt: msg.createdAt,
              newChatId: writtenChat._id,
            });
          } else {
            console.log('Chat not written.');
          }
        }
      });

      socket.on(MESSAGE_TYPES.CLIENT_CONNECTION_FAILED, (msg: any) => {
        if (msg) {
          disconnectSocket();
          navigation.navigate(SCREENS.CONNECTION_ESTABLISHED, {
            error: msg,
          });
        }
      });

      return () => {
        socket.off(MESSAGE_TYPES.CLIENT_CONNECTION_COMPLETED);
        socket.off(MESSAGE_TYPES.CLIENT_CONNECTION_FAILED);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSocketConnectionEstablished, walletReady]);

  return (
    <ClientConnectionContext.Provider value={null}>
      {children}
    </ClientConnectionContext.Provider>
  );
};

export const useClientConnection = () => useContext(ClientConnectionContext);

export default ClientConnectionProvider;
