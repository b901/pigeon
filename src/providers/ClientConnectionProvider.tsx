import React, { createContext, useContext, useEffect } from 'react';
import { Platform } from 'react-native';
import { useSocketConnection } from '~providers/SocketConnectionProvider';
import { useWallet } from '~providers/WalletProvider';
import { MESSAGE_TYPES } from '~constants/keys';

const ClientConnectionContext = createContext<any>(null);

const ClientConnectionProvider: React.FC<any> = ({ children }) => {
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();

  useEffect(() => {
    if (isSocketConnectionEstablished && walletReady) {
      socket.on(MESSAGE_TYPES.CLIENT_CONNECTION_COMPLETED, (msg: any) => {
        if (Platform.OS === 'ios') {
          console.log('iOS MSG:', msg);
        } else if (Platform.OS === 'android') {
          console.log('Android MSG:', msg);
        }
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSocketConnectionEstablished, walletReady]);

  return (
    <ClientConnectionContext.Provider value={null}>
      {children}
    </ClientConnectionContext.Provider>
  );
};

export const useClientConnectionProvider = () =>
  useContext(ClientConnectionContext);

export default ClientConnectionProvider;
