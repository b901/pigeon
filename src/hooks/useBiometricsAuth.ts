import { useEffect, useState } from 'react';
import { LocalAuthenticationResult } from 'expo-local-authentication';
import * as LocalAuthentication from 'expo-local-authentication';

export const useBiometricsAuth = () => {
  const [hasHardware, setHasHardware] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const checkDeviceForHardware = async () => {
    let compatible = await LocalAuthentication.hasHardwareAsync();
    setHasHardware(compatible);
  };

  const checkForBiometrics = async () => {
    let biometricRecords = false;
    try {
      biometricRecords = await LocalAuthentication.isEnrolledAsync();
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
      result = await LocalAuthentication.authenticateAsync();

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
    authenticate: showAuthenticationDialog,
  };
};
