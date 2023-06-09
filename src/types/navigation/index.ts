import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type RootStackParamList = {
  [SCREENS.WELCOME]: undefined;
  [SCREENS.PIN_CODE]: undefined;
};

export type WelcomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  SCREENS.WELCOME
>;
