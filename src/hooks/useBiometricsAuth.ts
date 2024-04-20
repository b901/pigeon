import { useEffect, useState } from 'react';
import {
  hasHardwareAsync,
  isEnrolledAsync,
  authenticateAsync,
} from 'expo-local-authentication';

export const useBiometricsAuth = () => {
  const [hasHardware, setHasHardware] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  const checkDeviceForHardware = async () => {
    try {
      const compatible = await hasHardwareAsync();
      setHasHardware(compatible);
    } catch (error) {
      console.log(error);
    }
  };

  const checkForBiometrics = async () => {
    try {
      const biometricRecords = await isEnrolledAsync();
      setIsEnrolled(biometricRecords);
    } catch (error) {
      console.log(error);
    }
  };

  const showAuthenticationDialog = async () => {
    try {
      const result = await authenticateAsync();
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
