import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import io from 'socket.io-client';
import { useSession } from '~providers/SessionProvider';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';
import { useWallet } from '~providers/WalletProvider';

interface ISocketConnectionState {
  socket: any;
  isSocketConnectionEstablished: boolean;
}

const initialSocketConnectionState = {
  socket: null,
  isSocketConnectionEstablished: false,
};

const SocketConnectionContext = createContext<ISocketConnectionState>(
  initialSocketConnectionState,
);

const SocketConnectionProvider: React.FC<any> = ({ children }) => {
  const { walletRead, walletReady } = useWallet();
  const { isValidSession } = useSession();
  const socketRef = useRef<any>(null);
  const [isSocketConnectionEstablished, setIsSocketConnectionEstablished] =
    useState(false);

  useEffect(() => {
    if (isValidSession && walletReady) {
      const serverConnection =
        walletRead({
          schema: REALM_SCHEMA_NAMES.CONTACT,
          filtered: 'isServer == true',
        })[0] || null;

      if (serverConnection && serverConnection.myDid) {
        const connectionQuery = {
          query: {
            clientDidForServer: serverConnection.myDid,
          },
        };
        socketRef.current = io('http://192.168.1.196:3000', connectionQuery);
      } else {
        socketRef.current = io('http://192.168.1.196:3000');
      }

      socketRef.current.on(MESSAGE_TYPES.CONNECT, () => {
        setIsSocketConnectionEstablished(true);
      });

      return () => {
        if (socketRef.current) {
          socketRef.current.disconnect();
          socketRef.current = null;
          setIsSocketConnectionEstablished(false);
        }
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValidSession, walletReady]);

  return (
    <SocketConnectionContext.Provider
      value={{ socket: socketRef.current, isSocketConnectionEstablished }}>
      {children}
    </SocketConnectionContext.Provider>
  );
};

export const useSocketConnection = () => useContext(SocketConnectionContext);

export default SocketConnectionProvider;
