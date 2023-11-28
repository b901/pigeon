import io from 'socket.io-client';
import { MESSAGE_TYPES } from '~constants/keys';

const useSocket = () => {
  const disconnectSocket = (socket: any) => {
    socket.disconnect();
    socket.off(MESSAGE_TYPES.CONNECT);
    socket.off(MESSAGE_TYPES.DISCONNECT);
  };

  const connectSocket = (connectionQuery = {}, autoDisconnect = false) => {
    const socket = io('http://192.168.1.196:3000', connectionQuery);

    socket.on(MESSAGE_TYPES.CONNECT, () => {
      if (autoDisconnect) {
        disconnectSocket(socket);
        return;
      }
    });
    socket.on(MESSAGE_TYPES.DISCONNECT, () => {});

    return socket;
  };

  return {
    disconnectSocket,
    connectSocket,
  };
};

export default useSocket;
