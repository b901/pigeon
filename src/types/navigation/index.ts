import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type SetUpStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.PIN_CODE_SET_UP]: undefined;
  [SCREENS.BIOMETRICS]: undefined;
  [SCREENS.ABOUT_YOU]: undefined;
  [SCREENS.TERMS_AND_CONDITIONS]: undefined;
};

export type SetUpStackNavigationProp =
  NativeStackNavigationProp<SetUpStackParamList>;
