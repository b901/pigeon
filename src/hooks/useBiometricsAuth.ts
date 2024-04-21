import { useEffect, useRef, useState } from 'react';
import {
  hasHardwareAsync,
  isEnrolledAsync,
  authenticateAsync,
} from 'expo-local-authentication';
import { AppState } from 'react-native';

export const useBiometricsAuth = () => {
  const appState = useRef(AppState.currentState);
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

  const checkIfBiometricsIsEnrolled = async () => {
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
    checkIfBiometricsIsEnrolled();
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        // When we go from app to settings to enable biometrics, we need to check again when we come back to the app.
        checkIfBiometricsIsEnrolled();
      }

      appState.current = nextAppState;
    });

    return () => {
      subscription.remove();
    };
  }, []);

  return {
    hasHardware,
    isEnrolled,
    showAuthenticationDialog,
  };
};
