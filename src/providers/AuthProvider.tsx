import React, { createContext, useState, useContext, useEffect } from 'react';
import Keychain from 'react-native-keychain';
import { useLoading } from '~providers/LoadingProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { hashValue } from '~utils/cryptographyHelpers';
import { ASYNC_STORAGE_KEYS, KEYSTORE_SERVICE_NAMES } from '~constants/keys';

interface AuthContextData {
  authenticated: boolean;
  setUpCompleted: boolean;
  logIn: ({
    enteredPin,
    authByBiometrics,
  }: {
    enteredPin?: string;
    authByBiometrics?: boolean;
  }) => Promise<void | boolean>;
  setUp: (enteredPin: string) => Promise<void>;
  logOut: () => void;
}

const initialAuthData: AuthContextData = {
  authenticated: false,
  setUpCompleted: false,
  logIn: async () => false,
  setUp: async () => {},
  logOut: () => {},
};

const keystoreOptions = {
  accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
};

const AuthContext = createContext<AuthContextData>(initialAuthData);

const AuthProvider: React.FC<any> = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [setUpCompleted, setSetUpCompleted] = useState(false);
  const { getData, setData, secureSetData, secureGetData } = useAsyncStorage();
  const { setLoading } = useLoading();

  const checkTotalFailedLoginAttempts = async () => {
    let totalLoginAttempts = await getData(
      ASYNC_STORAGE_KEYS.TOTAL_FAILED_LOGIN_ATTEMPTS,
    );
    totalLoginAttempts = totalLoginAttempts
      ? parseInt(totalLoginAttempts, 10) + 1
      : 1;
    await setData(
      ASYNC_STORAGE_KEYS.TOTAL_FAILED_LOGIN_ATTEMPTS,
      totalLoginAttempts.toString(),
    );
  };

  const checkCurrentFailedPinAttempts = async () => {
    let failedAttempts = await getData(ASYNC_STORAGE_KEYS.FAILED_PIN_ATTEMPTS);
    failedAttempts = failedAttempts ? parseInt(failedAttempts, 10) + 1 : 1;
    await setData(
      ASYNC_STORAGE_KEYS.FAILED_PIN_ATTEMPTS,
      failedAttempts.toString(),
    );
  };

  const logOut = () => {
    setAuthenticated(false);
  };

  const logIn = async ({
    enteredPin,
    authByBiometrics,
  }: {
    enteredPin?: string;
    authByBiometrics?: boolean;
  }) => {
    setLoading(true);

    if (enteredPin) {
      const savedHashedPin = await secureGetData(
        ASYNC_STORAGE_KEYS.PIN,
        KEYSTORE_SERVICE_NAMES.PIN_SERVICE,
      );

      const enteredHashedPin = hashValue(enteredPin);

      if (savedHashedPin === enteredHashedPin) {
        setLoading(false);
        await setData(ASYNC_STORAGE_KEYS.FAILED_PIN_ATTEMPTS, '0');
        setTimeout(() => {
          setAuthenticated(true);
        }, 1000);
        return true;
      } else {
        await checkCurrentFailedPinAttempts();
        await checkTotalFailedLoginAttempts();
        return false;
      }
    } else if (authByBiometrics) {
      setLoading(false);
      setTimeout(() => {
        setAuthenticated(true);
      }, 1000);
      return true;
    }
  };

  const setUp = async (enteredPin: string) => {
    const options = {
      ...keystoreOptions,
      service: KEYSTORE_SERVICE_NAMES.PIN_SERVICE,
    };
    const hashedPin = hashValue(enteredPin);
    await secureSetData(ASYNC_STORAGE_KEYS.PIN, hashedPin, options);
    await setData(ASYNC_STORAGE_KEYS.SET_UP_COMPLETED, true);
    setSetUpCompleted(true);
    setAuthenticated(true);
  };

  useEffect(() => {
    const checkSetUpCompleted = async () => {
      const setUpDone = await getData(ASYNC_STORAGE_KEYS.SET_UP_COMPLETED);
      if (setUpDone) {
        setSetUpCompleted(true);
      }
    };

    checkSetUpCompleted();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider
      value={{
        setUp,
        logIn,
        logOut,
        authenticated,
        setUpCompleted,
      }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthProvider;
