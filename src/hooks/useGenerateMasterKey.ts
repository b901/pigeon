import { useState, useEffect } from 'react';
import { AsyncStorage } from 'react-native';
import CryptoJS from 'crypto-js';
import * as Keychain from 'react-native-keychain';
import * as LocalAuthentication from 'expo-local-authentication';

const useGenerateMasterKey = () => {
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [useBiometrics, setUseBiometrics] = useState(false);

  const _generateMasterKey = () => {
    const randomKey = CryptoJS.lib.WordArray.random(32); // generate 32 byte key (256 bits)
    return randomKey.toString(CryptoJS.enc.Hex); // convert key to a hex string
  };

  const handlePinChange = (pinCode: string) => {
    setPin(pinCode);
  };

  const handleConfirmPinChange = (pinCode: string) => {
    setConfirmPin(pinCode);
  };

  const handleBiometricsChange = (useBio: boolean) => {
    setUseBiometrics(useBio);
  };

  const _authenticateUserWithBiometrics = async () => {
    const hasHardwareAsync = await LocalAuthentication.hasHardwareAsync();
    const isEnrolledAsync = await LocalAuthentication.isEnrolledAsync();
    if (hasHardwareAsync && isEnrolledAsync) {
      const authenticationResult =
        await LocalAuthentication.authenticateAsync();
      if (authenticationResult.success) {
        return true;
      }
    }
    return false;
  };

  useEffect(() => {
    const confirmPinAndGenerateMasterKey = async () => {
      if (pin !== confirmPin) {
        setPinError('Pins do not match');
        return;
      }

      if (pinError) {
        setPinError('');
      }

      if (useBiometrics) {
        const authenticated = await _authenticateUserWithBiometrics();
        if (!authenticated) {
          console.log('Failed to authenticate with biometrics');
          return;
        }
      }

      const hashedPin = CryptoJS.SHA256(pin).toString(CryptoJS.enc.Hex);

      try {
        await AsyncStorage.setItem('pin', hashedPin);
        const masterKey = _generateMasterKey();
        const options = {
          accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
          accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
          securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
        };
        await Keychain.setGenericPassword('masterKey', masterKey, options);
      } catch (error) {
        console.log(error);
      }
    };

    if (confirmPin && pin) {
      confirmPinAndGenerateMasterKey();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confirmPin]);

  return {
    handlePinChange,
    handleConfirmPinChange,
    handleBiometricsChange,
    pinError,
  };
};

export default useGenerateMasterKey;
