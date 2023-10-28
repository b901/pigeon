import React, { createContext, useContext, useEffect, useState } from 'react';
import Keychain from 'react-native-keychain';
import { Realm } from '@realm/react';
import { useSession } from '~providers/SessionProvider';
import { useLoading } from '~providers/LoadingProvider';
import { useError } from '~providers/ErrorProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { ASYNC_STORAGE_KEYS, KEYSTORE_SERVICE_NAMES } from '~constants/keys';
import { Chat, Contact, Group, Message, Profile } from '~constants/schemas';

const keystoreOptions = {
  accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
};

const WalletContext = createContext<any>(null);

const WalletProvider: React.FC<any> = ({ children }) => {
  const [wallet, setWallet] = useState<any>(null);
  const [walletReady, setWalletReady] = useState<any>(false);
  const { setLoading } = useLoading();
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
      // console.log('master key retreived', masterKeyFromStorage);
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
    setLoading(true);
    let writtenData = null;

    try {
      wallet?.write(() => {
        writtenData = wallet.create(schema, data, Realm.UpdateMode.Modified);
      });
    } catch (e) {
      setError(e);
      setLoading(false);
      console.log(e);
    }
    setError(null);
    setLoading(false);

    return writtenData;
  };

  const walletRead = ({
    schema,
    filtered,
    sorted,
  }: {
    schema: string;
    filtered: string;
    sorted: any;
  }) => {
    setLoading(true);

    let walletData: any = null;
    if (filtered && sorted) {
      try {
        walletData = wallet?.objects(schema).filtered(filtered).sorted(sorted);
      } catch (e) {
        setError(e);
        setLoading(false);
        console.log(e);
      }
    } else if (filtered) {
      try {
        walletData = wallet?.objects(schema).filtered(filtered);
      } catch (e) {
        setError(e);
        setLoading(false);
        console.log(e);
      }
    } else if (sorted) {
      try {
        walletData = wallet?.objects(schema).sorted(sorted);
      } catch (e) {
        setError(e);
        setLoading(false);
        console.log(e);
      }
    } else {
      walletData = wallet?.objects(schema);
    }

    setLoading(false);

    if (walletData) {
      setError(null);
    }

    return walletData;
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
      setLoading(true);
      try {
        let masterKey = await getMasterKey();

        // console.log('existingMasterKey', masterKey);

        if (!masterKey) {
          masterKey = await writeMasterKey();
          // console.log('writtenMasterKey', masterKey);
        }

        if (!wallet && masterKey instanceof Uint8Array) {
          const walletConfig = {
            schema: [Message, Chat, Group, Contact, Profile],
            encryptionKey: masterKey,
          };

          const initializedWallet: any = new Realm(walletConfig);

          if (initializedWallet) {
            setWallet(initializedWallet);
            setWalletReady(true);
            setLoading(false);
          }
        }
      } catch (e) {
        setError(e);
        setLoading(false);
        console.log(e);
      }
    };

    initializeWallet();

    return () => {
      closeWallet();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isValidSession]);

  return (
    <WalletContext.Provider
      value={{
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
