import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.PIN_CODE]: undefined;
  [SCREENS.BIOMETRICS]: undefined;
  [SCREENS.ABOUT_YOU]: undefined;
  [SCREENS.TERMS_AND_CONDITIONS]: undefined;
};

export type WelcomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  SCREENS.WELCOME
>;
