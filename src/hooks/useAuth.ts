import { useEffect, useState } from 'react';
import CryptoJS from 'crypto-js';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import {
  PIN,
  FIRST_TIME_SETUP,
  FAILED_PIN_ATTEMPTS,
  TOTAL_FAILED_LOGIN_ATTEMPTS,
} from '~constants/keys';

const useAuth = () => {
  const [authenticated, setAuthenticated] = useState(false);
  const { getData, setData } = useAsyncStorage();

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

  const checkPin = async (enteredPin: string) => {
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

  useEffect(() => {
    const fetchDataFromStorage = async () => {
      const pin = await getData(PIN);
      const firstTimeSetUp = await getData(FIRST_TIME_SETUP);

      if (pin && firstTimeSetUp) {
        setAuthenticated(true);
        await setData(FIRST_TIME_SETUP, false);
      }
    };

    fetchDataFromStorage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    authenticated,
    checkPin,
  };
};

export default useAuth;
