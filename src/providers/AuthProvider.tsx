import React, { createContext, useState, useContext, useEffect } from 'react';
import Keychain from 'react-native-keychain';
import { Realm } from '@realm/react';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import {
  PIN,
  FAILED_PIN_ATTEMPTS,
  TOTAL_FAILED_LOGIN_ATTEMPTS,
  SET_UP_COMPLETED,
  MASTER_KEY,
  KEYSTORE_SERVICE_NAMES,
} from '~constants/keys';
import { generateRandomBytes, hashValue } from '~utils/cryptographyHelpers';
import {
  Chat,
  Contact,
  Group,
  KeyPair,
  Message,
  User,
} from '~constants/schemas';

interface AuthContextData {
  authenticated: boolean;
  logInAuth: (enteredPin: string) => Promise<void>;
  setUpAuth: (enteredPin: string) => Promise<void>;
  deauthenticate: () => void;
  realm: any;
  setUpDone: boolean;
}

const initialAuthData: AuthContextData = {
  authenticated: false,
  logInAuth: async () => {},
  setUpAuth: async () => {},
  deauthenticate: () => {},
  realm: null,
  setUpDone: false,
};

const AuthContext = createContext<AuthContextData>(initialAuthData);

const AuthProvider: React.FC<any> = ({ children }) => {
  const [setUpDone, setSetUpDone] = useState(false);
  const [masterKey, setMasterKey] = useState<any>(null);
  const [realm, setRealm] = useState<any>(null);
  const [authenticated, setAuthenticated] = useState(false);
  const { getData, setData, secureSetData, secureGetData } = useAsyncStorage();

  const checkTotalFailedLoginAttempts = async () => {
    let totalLoginAttempts = await getData(TOTAL_FAILED_LOGIN_ATTEMPTS);
    totalLoginAttempts = totalLoginAttempts
      ? parseInt(totalLoginAttempts, 10) + 1
      : 1;
    await setData(TOTAL_FAILED_LOGIN_ATTEMPTS, totalLoginAttempts.toString());
  };

  const checkCurrentFailedPinAttempts = async () => {
    let failedAttempts = await getData(FAILED_PIN_ATTEMPTS);
    failedAttempts = failedAttempts ? parseInt(failedAttempts, 10) + 1 : 1;
    await setData(FAILED_PIN_ATTEMPTS, failedAttempts.toString());
  };

  const deauthenticate = () => {
    setAuthenticated(false);
  };

  const logInAuth = async (enteredPin: string) => {
    const pin = await getData(PIN);
    const hashedPin = hashValue(enteredPin);

    if (pin === hashedPin) {
      setAuthenticated(true);
      await setData(FAILED_PIN_ATTEMPTS, '0');
    } else {
      await checkCurrentFailedPinAttempts();
      await checkTotalFailedLoginAttempts();
    }
  };

  const setUpAuth = async (enteredPin: string) => {
    const options = {
      accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
      securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
      service: KEYSTORE_SERVICE_NAMES.PIN_SERVICE,
    };
    const hashedPin = hashValue(enteredPin);
    await secureSetData(PIN, hashedPin, options);
    await setData(SET_UP_COMPLETED, true);
    setAuthenticated(true);
  };

  const writeMasterKey = async () => {
    try {
      const mKey = generateRandomBytes(64);
      const options = {
        accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
        service: KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
      };

      await secureSetData(MASTER_KEY, mKey, options);
      return mKey;
    } catch (error) {
      console.log(error);
    }
  };

  const getMasterKey = async () => {
    try {
      const masterKeyFromStorage = await secureGetData(
        MASTER_KEY,
        KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
      );
      const loggedIn = authenticated && masterKeyFromStorage;

      if (loggedIn) {
        return new Uint8Array(masterKeyFromStorage);
      } else if (!setUpDone) {
        console.log('HERE');
        return await writeMasterKey();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData(SET_UP_COMPLETED).then(setUpCompleted => {
      if (setUpCompleted) {
        setSetUpDone(true);
      }
    });

    getMasterKey().then(mKey => {
      setMasterKey(mKey);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);

  useEffect(() => {
    if (masterKey && !realm) {
      console.log('HERE HERE');
      let realmConfig = {
        schema: [KeyPair, Message, Chat, Group, Contact, User],
        encryptionKey: masterKey,
      };

      const R: any = new Realm(realmConfig);

      setRealm(R);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [masterKey]);

  return (
    <AuthContext.Provider
      value={{
        setUpAuth,
        logInAuth,
        authenticated,
        deauthenticate,
        realm,
        setUpDone,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthProvider;
