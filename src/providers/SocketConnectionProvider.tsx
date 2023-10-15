import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import io from 'socket.io-client';
import { useSession } from '~providers/SessionProvider';
import { MESSAGE_TYPES } from '~constants/keys';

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
  const { isValidSession } = useSession();
  const socketRef = useRef<any>(null);
  const [isSocketConnectionEstablished, setIsSocketConnectionEstablished] =
    useState(false);

  useEffect(() => {
    if (isValidSession) {
      socketRef.current = io('http://192.168.1.196:3000');
      socketRef.current.on(MESSAGE_TYPES.CONNECTION, () => {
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
  }, [isValidSession]);

  return (
    <SocketConnectionContext.Provider
      value={{ socket: socketRef.current, isSocketConnectionEstablished }}>
      {children}
    </SocketConnectionContext.Provider>
  );
};

export const useSocketConnection = () => useContext(SocketConnectionContext);

export default SocketConnectionProvider;
