import React, {
  createContext,
  useContext,
  useRef,
  useCallback,
  useEffect,
  ReactNode,
} from 'react';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { receiveMessage } from '~utils/cryptographyHelpers';
import { useNavia } from '~providers/NaviaProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MEDIATOR_DID } from '@env';
import { v4 as uuidv4 } from 'uuid';

const URL_WEBSOCKET = 'wss://9eb4-213-55-245-111.ngrok-free.app/ws';
const DID_COMM_AUTH_URL = 'https://didcomm.org/pidgin/1.0/auth';

interface SocketContextType {
  isConnected: boolean;
  socketSendMessage: (message: string) => void;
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
  const socketRef = useRef<WebSocket | null>(null);
  const [isConnected, setIsConnected] = React.useState(false);
  const { didCommMessaging } = useNavia();
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const baseReconnectDelay = 1000;
  const maxReconnectDelay = 30000;

  console.log(
    '🔌 SocketProvider: Initializing with didCommMessaging:',
    didCommMessaging,
  );

  const socketSendMessage = useCallback((message: string): void => {
    console.log('📤 SocketProvider: Attempting to send message');
    console.log('📤 SocketProvider: Socket connected:', !!socketRef.current);
    console.log('📤 SocketProvider: Message length:', message?.length || 0);

    if (!socketRef.current || socketRef.current.readyState !== WebSocket.OPEN) {
      console.error('❌ SocketProvider: No active WebSocket connection');
      throw new Error('No active WebSocket connection');
    }

    try {
      console.log('📤 SocketProvider: Sending message via WebSocket');
      socketRef.current.send(message);
      console.log('✅ SocketProvider: Message sent successfully');
    } catch (error) {
      console.error('❌ SocketProvider: Error sending message:', error);
      throw error;
    }
  }, []);

  const mediatorInit = useCallback(async () => {
    console.log('🏗️ SocketProvider: Starting mediator initialization');

    let myDidForMediator: string | null | undefined =
      await AsyncStorage.getItem(ASYNC_STORAGE_KEYS.MEDIATOR_DID);

    console.log(
      '🏗️ SocketProvider: Existing DID from storage:',
      !!myDidForMediator,
    );

    if (!myDidForMediator) {
      console.log('🏗️ SocketProvider: Generating new DID for mediator');
      console.log(
        '🏗️ SocketProvider: didCommMessaging available:',
        !!didCommMessaging,
      );
      console.log('🏗️ SocketProvider: DID_COMM_AUTH_URL:', DID_COMM_AUTH_URL);

      myDidForMediator = didCommMessaging?.generateDid(DID_COMM_AUTH_URL, []);

      console.log('🏗️ SocketProvider: Generated DID:', myDidForMediator);

      if (myDidForMediator) {
        console.log('🏗️ SocketProvider: Saving DID to storage');
        await AsyncStorage.setItem(
          ASYNC_STORAGE_KEYS.MEDIATOR_DID,
          myDidForMediator,
        );
        console.log('🏗️ SocketProvider: DID saved to storage successfully');
      } else {
        console.error('❌ SocketProvider: Failed to generate DID');
      }
    } else {
      console.log('🏗️ SocketProvider: Using existing DID from storage');
    }

    console.log('🏗️ SocketProvider: Mediator initialization complete');
    return myDidForMediator;
  }, [didCommMessaging]);

  const connectSocket = useCallback(async () => {
    // Clear any existing reconnect timeout
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    console.log('🔌 SocketProvider: Starting WebSocket connection');
    console.log(
      `🔌 SocketProvider: Attempt ${reconnectAttemptsRef.current + 1}`,
    );
    console.log('🔌 SocketProvider: URL_WEBSOCKET:', URL_WEBSOCKET);
    console.log('🔌 SocketProvider: MEDIATOR_DID:', MEDIATOR_DID);

    const myDidForMediator = (await mediatorInit()) || '';
    console.log('🔌 SocketProvider: Got DID for mediator:', !!myDidForMediator);

    if (!myDidForMediator) {
      console.error(
        '❌ SocketProvider: No DID available for mediator connection',
      );
      return;
    }

    const msg = JSON.stringify({
      id: uuidv4(),
      from: myDidForMediator,
      type: DID_COMM_AUTH_URL,
      body: {
        message: 'cao',
      },
    });
    console.log('🔌 SocketProvider: Packing auth message');
    const authMessagePacked = await didCommMessaging?.pack(
      msg,
      myDidForMediator,
      MEDIATOR_DID,
    );

    console.log('🔌 SocketProvider: Auth message packed:', authMessagePacked);

    console.log('🔌 SocketProvider: Auth message packed:', !!authMessagePacked);

    console.log('🔌 SocketProvider: Creating WebSocket connection');

    const ws = new WebSocket(URL_WEBSOCKET);

    ws.onopen = () => {
      console.log('✅ SocketProvider: WebSocket connected successfully');

      if (authMessagePacked) {
        console.log('🔐 SocketProvider: Sending auth message');
        ws.send(authMessagePacked);
        console.log('✅ SocketProvider: Auth message sent');
      }

      socketRef.current = ws;
      setIsConnected(true);
      reconnectAttemptsRef.current = 0;
    };

    ws.onmessage = async event => {
      console.log('📥 SocketProvider: Received message from WebSocket');
      console.log(
        '📥 SocketProvider: Message length:',
        event.data?.length || 0,
      );
      console.log('📥 SocketProvider: Raw message content:', event.data);

      try {
        await receiveMessage(event.data, null, socketSendMessage);
        console.log('✅ SocketProvider: Message processed successfully');
      } catch (error) {
        console.error(
          '❌ SocketProvider: Error processing received message:',
          error,
        );
      }
    };

    ws.onclose = event => {
      console.log('🔌 SocketProvider: WebSocket closed');
      console.log(
        '🔌 SocketProvider: Close code:',
        event.code,
        'Reason:',
        event.reason,
      );
      socketRef.current = null;
      setIsConnected(false);

      const delay = Math.min(
        baseReconnectDelay * Math.pow(2, reconnectAttemptsRef.current),
        maxReconnectDelay,
      );
      console.log(
        `🔄 SocketProvider: Reconnecting in ${delay}ms (attempt ${
          reconnectAttemptsRef.current + 1
        })`,
      );

      reconnectAttemptsRef.current += 1;
      reconnectTimeoutRef.current = setTimeout(() => {
        connectSocket();
      }, delay);
    };

    ws.onerror = error => {
      console.error('❌ SocketProvider: WebSocket error:', error);
      setIsConnected(false);

      const delay = Math.min(
        baseReconnectDelay * Math.pow(2, reconnectAttemptsRef.current),
        maxReconnectDelay,
      );
      console.log(
        `🔄 SocketProvider: Reconnecting after error in ${delay}ms (attempt ${
          reconnectAttemptsRef.current + 1
        })`,
      );

      reconnectAttemptsRef.current += 1;
      reconnectTimeoutRef.current = setTimeout(() => {
        connectSocket();
      }, delay);
    };

    console.log('🔌 SocketProvider: WebSocket event listeners attached');
  }, [mediatorInit, socketSendMessage, didCommMessaging]);

  useEffect(() => {
    console.log('🔄 SocketProvider: useEffect triggered');
    console.log(
      '🔄 SocketProvider: Current socket exists:',
      !!socketRef.current,
    );
    console.log(
      '🔄 SocketProvider: didCommMessaging available:',
      !!didCommMessaging,
    );

    if (!socketRef.current && didCommMessaging) {
      console.log('🔄 SocketProvider: Initiating WebSocket connection');
      connectSocket();
    } else if (!didCommMessaging) {
      console.log(
        '⏳ SocketProvider: Waiting for didCommMessaging to be available',
      );
    }

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }
      if (socketRef.current) {
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, [connectSocket, didCommMessaging]);

  const value = {
    isConnected,
    socketSendMessage,
  };

  console.log('🔌 SocketProvider: Rendering with isConnected:', isConnected);

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export default SocketProvider;
