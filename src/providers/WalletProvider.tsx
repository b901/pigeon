import React, { createContext, useContext, useEffect, useState } from 'react';
import Realm from 'realm';
import Keychain from 'react-native-keychain';
import { useSession } from '~providers/SessionProvider';
import { useError } from '~providers/ErrorProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { ASYNC_STORAGE_KEYS, KEYSTORE_SERVICE_NAMES } from '~constants/keys';
import {
  Chat,
  Contact,
  Group,
  Message,
  Profile,
  Attachment,
  AttachmentData,
  Body,
  DidCommMessage,
  DidData,
} from '~constants/schemas';

const keystoreOptions = {
  accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
};

const WalletContext = createContext<any>(null);

const WalletProvider: React.FC<any> = ({ children }) => {
  const [wallet, setWallet] = useState<any>(null);
  const [walletReady, setWalletReady] = useState<any>(false);
  const { setError } = useError();
  const { secureSetData, secureGetData } = useAsyncStorage();
  const { isValidSession } = useSession();

  const writeMasterKey = async () => {
    try {
      const mKey = generateRandomBytes(64);
      const options = {
        ...keystoreOptions,
        service: KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
      };

      await secureSetData(ASYNC_STORAGE_KEYS.MASTER_KEY, mKey, options);

      return mKey;
    } catch (e) {
      setError(e);
      console.log(e);
    }
  };

  const getMasterKey = async () => {
    try {
      return await secureGetData(
        ASYNC_STORAGE_KEYS.MASTER_KEY,
        KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
      );
    } catch (e) {
      setError(e);
      console.log(e);
    }
  };

  const walletWrite = (schema: string, data: any) => {
    let writtenData = null;

    try {
      wallet?.write(() => {
        writtenData = wallet.create(schema, data, Realm.UpdateMode.Modified);
      });
    } catch (e) {
      setError(e);
      console.log(e);
    }

    return writtenData;
  };

  const walletDelete = (schema: string, primaryKey: any) => {
    try {
      wallet?.write(() => {
        const objectToDelete = wallet.objectForPrimaryKey(schema, primaryKey);
        if (objectToDelete) {
          wallet.delete(objectToDelete);
        }
      });
    } catch (e) {
      setError(e);
      console.log(e);
    }
  };

  const walletRead = ({
    schema,
    filtered,
    sorted,
    currentPage,
    pageSize,
  }: {
    schema: string;
    filtered: string;
    sorted: any;
    currentPage: number;
    pageSize: number;
  }) => {
    try {
      let walletData: any = null;

      if (filtered && sorted) {
        walletData = wallet?.objects(schema).filtered(filtered).sorted(sorted);
      } else if (filtered) {
        walletData = wallet?.objects(schema).filtered(filtered);
      } else if (sorted) {
        walletData = wallet?.objects(schema).sorted(sorted);
      } else {
        walletData = wallet?.objects(schema);
      }

      const offset = currentPage * pageSize;

      if (walletData && pageSize) {
        const reversedData = walletData.slice().reverse();
        walletData = reversedData.slice(offset, offset + pageSize).reverse();
      }

      if (walletData) {
        setError(null);
      }

      return walletData;
    } catch (e) {
      setError(e);
      console.log(e);
    }
  };

  const closeWallet = () => {
    if (wallet) {
      wallet.close();
      setWallet(null);
      setWalletReady(false);
    }
  };

  useEffect(() => {
    if (!isValidSession) {
      closeWallet();
      return;
    }

    const initializeWallet = async () => {
      let masterKey = await getMasterKey();

      if (!masterKey) {
        masterKey = await writeMasterKey();
      }

      if (!wallet && masterKey instanceof Uint8Array) {
        const walletConfig = {
          schema: [
            Message,
            Chat,
            Group,
            Contact,
            Profile,
            Attachment,
            Body,
            DidCommMessage,
            AttachmentData,
            DidData,
          ],
          encryptionKey: masterKey,
        };

        const initializedWallet: any = new Realm(walletConfig);

        if (initializedWallet) {
          setWallet(initializedWallet);
          setWalletReady(true);
        }
      }
    };

    initializeWallet().catch(e => {
      setError(e);
      console.log(e);
    });

    return () => {
      closeWallet();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValidSession]);

  return (
    <WalletContext.Provider
      value={{
        wallet,
        walletDelete,
        walletRead,
        walletWrite,
        walletReady,
      }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);

export default WalletProvider;
