import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import io from 'socket.io-client';
import { MESSAGE_TYPES } from '~constants/keys';

const useSocket = (connectionQuery = {}) => {
  const [socket, setSocket] = useState<any>(null);

  useFocusEffect(
    useCallback(() => {
      if (!socket) {
        connectSocket();
      }

      return () => disconnectSocket();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  const disconnectSocket = () => {
    socket.disconnect();
    socket.off(MESSAGE_TYPES.CONNECT);
    socket.off(MESSAGE_TYPES.DISCONNECT);
    setSocket(null);
  };

  const connectSocket = () => {
    const sock = io('http://192.168.0.21:3000', connectionQuery);

    socket.on(MESSAGE_TYPES.CONNECT, () => {
      setSocket(sock);
    });

    socket.on(MESSAGE_TYPES.DISCONNECT, () => {});
  };

  return {
    socket,
  };
};

export default useSocket;
