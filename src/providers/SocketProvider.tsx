import React, {
  createContext,
  useContext,
  useRef,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';
import io, { Socket } from 'socket.io-client';
import { usePushNotifications } from '~providers/PushNotificationsProvider';
import { useContacts } from '~providers/ContactsProvider';
import { SOCKET_MESSAGE_TYPES } from '~constants/keys';
import { receiveMessage } from '~utils/cryptographyHelpers';
import { useRealm } from '@realm/react';
import { BASE_URL_WEBSOCKET } from '@env';

interface SocketContextType {
  isConnected: boolean;
  socketSendMessage: (message: string) => void;
  on: (event: string, callback: (...args: any[]) => void) => void;
  off: (event: string, callback?: (...args: any[]) => void) => void;
}

const SocketContext = createContext<SocketContextType | null>(null);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

interface SocketProviderProps {
  children: ReactNode;
}

const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const realm = useRealm();
  const { contacts } = useContacts();
  const { pushNotificationsToken } = usePushNotifications();
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = React.useState(false);

  const socketSendMessage = useCallback(
    (message: string, callback?: Function): void => {
      if (!socketRef.current) {
        throw new Error('No active socket connection');
      }

      try {
        socketRef.current.emit(
          SOCKET_MESSAGE_TYPES.CLIENT_TO_MEDIATOR,
          message,
          callback,
        );
      } catch (error) {
        throw error;
      }
    },
    [],
  );

  const on = useCallback(
    (event: string, callback: (...args: any[]) => void) => {
      if (socketRef.current) {
        socketRef.current.on(event, callback);
      }
    },
    [],
  );

  const off = useCallback(
    (event: string, callback?: (...args: any[]) => void) => {
      if (socketRef.current) {
        socketRef.current.off(event, callback);
      }
    },
    [],
  );

  const connectSocket = useCallback(() => {
    const myDids = contacts.map((contact: any) => contact.myDid);

    const connectionQuery = {
      query: {
        myDids,
        pushNotificationsToken,
      },
    };

    if (connectionQuery.query.myDids.length > 0) {
      const sock = io(BASE_URL_WEBSOCKET, connectionQuery);

      sock.on(SOCKET_MESSAGE_TYPES.CONNECT, () => {
        console.log('Socket connected');
        socketRef.current = sock;
        setIsConnected(true);
      });

      sock.on(
        SOCKET_MESSAGE_TYPES.MEDIATOR_TO_CLIENT,
        async (message: string) => {
          await receiveMessage(message, realm, socketSendMessage);
        },
      );

      sock.on(SOCKET_MESSAGE_TYPES.DISCONNECT, () => {
        console.log('Socket disconnected');
        socketRef.current = null;
        setIsConnected(false);
      });

      sock.on(SOCKET_MESSAGE_TYPES.CONNECTION_ERROR, error => {
        console.error('Socket connection error:', error);
        setIsConnected(false);
      });
    }
  }, [pushNotificationsToken, contacts, realm, socketSendMessage]);

  const disconnectSocket = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      setIsConnected(false);
    }
  }, []);

  useEffect(() => {
    if (!socketRef.current) {
      connectSocket();
    }

    return () => disconnectSocket();
  }, [connectSocket, disconnectSocket]);

  const value = {
    isConnected,
    socketSendMessage,
    on,
    off,
  };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export default SocketProvider;
