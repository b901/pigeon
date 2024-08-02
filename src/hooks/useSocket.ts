import { useRef, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import io, { Socket } from 'socket.io-client';
import { SOCKET_MESSAGE_TYPES } from '~constants/keys';

interface ConnectionQuery {
  [key: string]: any;
}

const useSocket = (connectionQuery: ConnectionQuery = {}) => {
  const socketRef = useRef<Socket | null>(null);

  const connectSocket = useCallback(() => {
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
  }, [connectionQuery]);

  const disconnectSocket = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (!socketRef.current) {
        connectSocket();
      }

      return () => {
        if (socketRef.current) {
          socketRef.current.off(SOCKET_MESSAGE_TYPES.CONNECT);
          socketRef.current.off(SOCKET_MESSAGE_TYPES.DISCONNECT);
          socketRef.current.off(SOCKET_MESSAGE_TYPES.SEND_MESSAGE);
          socketRef.current.off(SOCKET_MESSAGE_TYPES.RECEIVE_MESSAGE);
          socketRef.current.off(SOCKET_MESSAGE_TYPES.CONNECTION_ERROR);
          disconnectSocket();
        }
      };
    }, [connectSocket, disconnectSocket]),
  );

  const socketSendMessage = useCallback(
    async (message: string): Promise<void> => {
      if (!socketRef.current) {
        throw new Error('No active socket connection'); // TODO: Handle this outside.
      }

      try {
        await socketRef.current.emitWithAck(
          SOCKET_MESSAGE_TYPES.SEND_MESSAGE,
          message,
        );
        console.log('Message sent successfully');
      } catch (error) {
        console.error('Failed to send message:', error);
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

  return {
    isConnected: !!socketRef.current,
    socketSendMessage,
    on,
    off,
  };
};

export default useSocket;
