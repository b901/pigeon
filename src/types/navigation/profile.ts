import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type ProfileStackParamList = {
  [SCREENS.BACKUP_PHRASE]: undefined;
  [SCREENS.CONFIRM_BACKUP_PHRASE]: { mnemonicPhrase: string };
};

export type ProfileStackParamListStackNavigationProp =
  NativeStackNavigationProp<ProfileStackParamList>;
