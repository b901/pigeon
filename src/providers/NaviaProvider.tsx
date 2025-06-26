import React, {
  createContext,
  useContext,
  ReactNode,
  useState,
  useEffect,
  useCallback,
} from 'react';
import { didCom, type DidComInterface } from 'react-native-my-rest-lib';
import { getMasterKey, writeMasterKey } from '~utils/masterKey';
import RNFS from 'react-native-fs';

interface NaviaContextType {
  didCommMessaging: DidComInterface | undefined;
}

const NaviaContext = createContext<NaviaContextType | undefined>(undefined);

interface NaviaProviderProps {
  children: ReactNode;
}

const NAVIA_DB_PATH = `${RNFS.DocumentDirectoryPath}/navia.db`;

const NaviaProvider = ({ children }: NaviaProviderProps) => {
  const [didCommMessaging, setDidCommMessaging] = useState<DidComInterface>();

  console.log(
    '🏗️ NaviaProvider: Initializing with didCommMessaging:',
    didCommMessaging,
  );
  console.log('🏗️ NaviaProvider: NAVIA_DB_PATH:', NAVIA_DB_PATH);

  const provisionOrOpen = useCallback(async () => {
    console.log('🔑 NaviaProvider: Starting provisionOrOpen');
    console.log('🔑 NaviaProvider: Creating didCom instance');

    try {
      const didCommMsging = didCom(NAVIA_DB_PATH);
      console.log(
        '🔑 NaviaProvider: didCom instance created:',
        !!didCommMsging,
      );

      console.log('🔑 NaviaProvider: Getting master key');
      let masterKey = await getMasterKey();
      console.log('🔑 NaviaProvider: Got master key:', !!masterKey);

      if (!masterKey) {
        console.log('🔑 NaviaProvider: No master key found, writing new one');
        masterKey = await writeMasterKey();
        console.log('🔑 NaviaProvider: New master key written:', !!masterKey);

        if (masterKey) {
          console.log('🔑 NaviaProvider: Opening database with new master key');
          (didCommMsging as any).open(NAVIA_DB_PATH, masterKey);
          console.log(
            '🔑 NaviaProvider: Database opened successfully with new master key',
          );
        } else {
          console.error('❌ NaviaProvider: Failed to write master key');
          throw new Error('Failed to write master key');
        }
      } else {
        console.log('🔑 NaviaProvider: Opening existing database');
        (didCommMsging as any).open(NAVIA_DB_PATH, masterKey);
        console.log('🔑 NaviaProvider: Database opened successfully');
      }

      console.log('🔑 NaviaProvider: Setting didCommMessaging state');
      setDidCommMessaging(didCommMsging);
      console.log('🔑 NaviaProvider: didCommMessaging state set');
    } catch (error) {
      console.error('❌ NaviaProvider: Error in provisionOrOpen:', error);
      throw error;
    }
  }, []);

  useEffect(() => {
    console.log('🔄 NaviaProvider: useEffect triggered');
    try {
      console.log('🔄 NaviaProvider: Calling provisionOrOpen');
      provisionOrOpen();
    } catch (error) {
      console.error('❌ NaviaProvider: Error in useEffect:', error);
    }
  }, [provisionOrOpen]);

  const value = {
    didCommMessaging,
  };

  console.log(
    '🏗️ NaviaProvider: Rendering with didCommMessaging:',
    !!didCommMessaging,
  );

  return (
    <NaviaContext.Provider value={value}>{children}</NaviaContext.Provider>
  );
};

export const useNavia = () => {
  const context = useContext(NaviaContext);

  if (context === undefined) {
    throw new Error('useNavia must be used within a NaviaProvider');
  }

  return context;
};

export default NaviaProvider;
