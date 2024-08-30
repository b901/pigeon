import { useRef, useCallback, useEffect } from 'react';
import io, { Socket } from 'socket.io-client';
import { SOCKET_MESSAGE_TYPES } from '~constants/keys';

interface ConnectionQuery {
  [key: string]: any;
}

const useSocket = (connectionQuery: ConnectionQuery = {}) => {
  const socketRef = useRef<Socket | null>(null);

  const connectSocket = useCallback(() => {
    if (connectionQuery.query.theirDid && connectionQuery.query.myDid) {
      const sock = io('http://192.168.1.196:8000', connectionQuery);

      sock.on(SOCKET_MESSAGE_TYPES.CONNECT, () => {
        console.log('Socket connected');
        socketRef.current = sock;
      });

      sock.on(SOCKET_MESSAGE_TYPES.DISCONNECT, () => {
        console.log('Socket disconnected');
        socketRef.current = null;
      });

      sock.on(SOCKET_MESSAGE_TYPES.CONNECTION_ERROR, error => {
        console.error('Socket connection error:', error);
      });
    }
  }, [connectionQuery]);

  const disconnectSocket = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  };

  useEffect(() => {
    if (!socketRef.current) {
      connectSocket();
    }

    return () => disconnectSocket();
  }, [connectSocket]);

  const socketSendMessage = useCallback((message: string): void => {
    if (!socketRef.current) {
      throw new Error('No active socket connection'); // TODO: Handle this outside.
    }

    try {
      // TODO: There is emitWithAck method in socket.io-client, which can be used to get ack from server.
      socketRef.current.emit(SOCKET_MESSAGE_TYPES.CLIENT_TO_MEDIATOR, message);
    } catch (error) {
      throw error;
    }
  }, []);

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

  return {
    isConnected: !!socketRef.current,
    socketSendMessage,
    on,
    off,
  };
};

export default useSocket;
