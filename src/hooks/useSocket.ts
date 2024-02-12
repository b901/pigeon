import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import io from 'socket.io-client';
import { SOCKET_MESSAGE_TYPES } from '~constants/keys';

const useSocket = (connectionQuery = {}) => {
  const [socket, setSocket] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      if (!socket) {
        connectSocket();
      }

      return () => disconnectSocket();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [socket]),
  );

  const disconnectSocket = () => {
    if (socket) {
      socket.disconnect();
    }
  };

  const connectSocket = () => {
    const sock = io('http://192.168.1.196:8000', connectionQuery);

    sock.on(SOCKET_MESSAGE_TYPES.CONNECT, () => {
      setSocket(sock);
    });

    sock.on(SOCKET_MESSAGE_TYPES.DISCONNECT, () => {
      sock.off(SOCKET_MESSAGE_TYPES.CONNECT);
      sock.off(SOCKET_MESSAGE_TYPES.DISCONNECT);
      sock.off(SOCKET_MESSAGE_TYPES.CHAT_MESSAGE);
      setSocket(null);
    });
  };

  return {
    socket,
  };
};

export default useSocket;
