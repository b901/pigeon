import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type SetUpStackParamList = {
  [SCREENS.WELCOME]: {
    isRestoreFlow?: boolean;
  };
  [SCREENS.PIN_CODE_SET_UP]: undefined;
  [SCREENS.BIOMETRICS]: { pin: string };
  [SCREENS.ABOUT_YOU]: { pin: string; biometricsEnabled: boolean };
  [SCREENS.TERMS_AND_CONDITIONS]: {
    pin: string;
    biometricsEnabled: boolean;
    displayName: string;
    avatar: string;
  };
  [SCREENS.RESTORE_BACKUP]: undefined;
};

export type SetUpStackNavigationProp =
  NativeStackNavigationProp<SetUpStackParamList>;
