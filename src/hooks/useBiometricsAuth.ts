import { useEffect, useState } from 'react';
import {
  hasHardwareAsync,
  isEnrolledAsync,
  authenticateAsync,
  LocalAuthenticationResult,
} from 'expo-local-authentication';

export const useBiometricsAuth = () => {
  const [hasHardware, setHasHardware] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const checkDeviceForHardware = async () => {
    // TODO: Check if the device has compatible biometrics hardware (handle this in error modal UI)
    let compatible = await hasHardwareAsync();
    setHasHardware(compatible);
  };

  const checkForBiometrics = async () => {
    // TODO: Check if biometrics on the actual device are set up. ie. fingerprints / faceID (handle this in error modal UI)
    let biometricRecords = false;
    try {
      biometricRecords = await isEnrolledAsync();
    } catch (error) {
      console.log(error);
    }
    setIsEnrolled(biometricRecords);
  };

  const showAuthenticationDialog = async () => {
    if (!hasHardware || !isEnrolled) {
      console.log('Your device is incompatible.');
      return;
    }

    let result: LocalAuthenticationResult | null;
    try {
      result = await authenticateAsync();
      return result.success;
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    checkDeviceForHardware();
    checkForBiometrics();
  }, []);

  return {
    hasHardware,
    isEnrolled,
    showAuthenticationDialog,
  };
};
