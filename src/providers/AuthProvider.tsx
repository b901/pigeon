import React, { createContext, useState, useContext } from 'react';
import CryptoJS from 'crypto-js';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import {
  PIN,
  FAILED_PIN_ATTEMPTS,
  TOTAL_FAILED_LOGIN_ATTEMPTS,
} from '~constants/keys';
import Keychain from 'react-native-keychain';

interface AuthContextData {
  authenticated: boolean;
  logInAuth: (enteredPin: string) => Promise<void>;
  setUpAuth: (enteredPin: string) => Promise<void>;
}

const initialAuthData: AuthContextData = {
  authenticated: false,
  logInAuth: async () => {},
  setUpAuth: async () => {},
};

const AuthContext = createContext<AuthContextData>(initialAuthData);

const AuthProvider: React.FC<any> = ({ children }) => {
  const [authenticated, setAuthenticated] = useState(false);
  const { getData, setData, secureSetData } = useAsyncStorage();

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

  const logInAuth = async (enteredPin: string) => {
    const pin = await getData(PIN);
    const hashedPin = CryptoJS.SHA256(enteredPin).toString(CryptoJS.enc.Hex);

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
    };
    const hashedPin = CryptoJS.SHA256(enteredPin).toString(CryptoJS.enc.Hex);
    await secureSetData(PIN, hashedPin, options);
    setAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{ setUpAuth, logInAuth, authenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default AuthProvider;
