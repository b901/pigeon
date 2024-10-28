import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  registerAriesAskar,
  ariesAskar,
  StoreHandle,
} from '@hyperledger/aries-askar-react-native';
import * as FileSystem from 'expo-file-system';
import bs58 from 'bs58';

// AskarProvider is a React Context Provider that initializes the Askar store

const AskarContext = createContext<{ storeHandle: StoreHandle | null }>({
  storeHandle: null,
});

type AskarProviderProps = {
  children: React.ReactNode;
  encryptionKey: string;
};

const AskarProvider: React.FC<AskarProviderProps> = ({
  children,
  encryptionKey,
}) => {
  const [storeHandle, setStoreHandle] = useState<StoreHandle | null>(null);

  useEffect(() => {
    if (!encryptionKey) {
      return;
    }

    const initAskar = async () => {
      try {
        registerAriesAskar({ askar: ariesAskar });

        const keyBytes = bs58.decode(encryptionKey);
        if (keyBytes.length !== 32) {
          throw new Error(
            'Encryption key must be 32 bytes after Base58 decoding.',
          );
        }

        const documentDir = FileSystem.documentDirectory || '';

        const askarDirectory = `${documentDir}askar/`;

        const dirInfo = await FileSystem.getInfoAsync(askarDirectory);
        if (!dirInfo.exists) {
          await FileSystem.makeDirectoryAsync(askarDirectory, {
            intermediates: true,
          });
        }

        const askarDirPathForAskar = askarDirectory.startsWith('file://')
          ? askarDirectory.slice(7)
          : askarDirectory;

        const fullStorePath = `${askarDirPathForAskar}askar_store.sqlite3`;

        const specUri = `sqlite:///${fullStorePath}`;

        const keyMethod = 'raw';
        const passKey = encryptionKey;

        const options = {
          specUri,
          keyMethod,
          passKey,
        };

        try {
          const handle = await ariesAskar.storeOpen(options);
          setStoreHandle(handle);
        } catch (openError) {
          try {
            const handle = await ariesAskar.storeProvision({
              ...options,
              recreate: false,
            });
            setStoreHandle(handle);
          } catch (provisionError) {
            throw provisionError;
          }
        }
      } catch (e) {
        console.error('Unexpected error in initAskar:', e);
      }
    };

    initAskar();
  }, [encryptionKey]);

  if (!encryptionKey || !storeHandle) {
    // TODO: Add a loading spinner
    return null;
  }

  return (
    <AskarContext.Provider value={{ storeHandle }}>
      {children}
    </AskarContext.Provider>
  );
};

export const useAskar = () => {
  return useContext(AskarContext);
};

export default AskarProvider;
