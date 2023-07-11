import React, { useEffect, useState } from 'react';
import { useAuth } from '~providers/AuthProvider';

interface SessionData {
  expiresAt: number;
  isValidSession: boolean;
}

const initialSessionData: SessionData = {
  expiresAt: 0,
  isValidSession: false,
};

const SessionContext = React.createContext(initialSessionData);

const ONE_HOUR = 60 * 60 * 1000;

const SessionProvider: React.FC<any> = ({ children }) => {
  const { realm } = useAuth();
  const [session, setSession] = useState<SessionData>(initialSessionData);
  const { authenticated, deauthenticate } = useAuth();

  const createSession = () => {
    const expiresAt = new Date().getTime() + ONE_HOUR;
    const newSession = { expiresAt, isValidSession: true };
    setSession(newSession);
  };

  const destroySession = () => {
    setSession(initialSessionData);
    deauthenticate();
    realm?.close();
  };

  useEffect(() => {
    if (session.isValidSession) {
      const timeRemaining = session.expiresAt - new Date().getTime();

      const sessionTimer = setTimeout(() => {
        if (timeRemaining <= 0) {
          destroySession();
        }
      }, timeRemaining);

      return () => {
        clearTimeout(sessionTimer);
        realm?.close();
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.isValidSession]);

  useEffect(() => {
    if (authenticated && !session.isValidSession) {
      createSession();
    }
  }, [authenticated, session.isValidSession]);

  return (
    <SessionContext.Provider value={session}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => React.useContext(SessionContext);

export default SessionProvider;
