import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type ProfileStackParamList = {
  [SCREENS.BACKUP_PHRASE]: undefined;
  [SCREENS.CONFIRM_BACKUP_PHRASE]: { mnemonicPhrase: string };
  [SCREENS.RESTORE_BACKUP]: undefined;
  [SCREENS.ONBOARDING_BACKUP]: undefined;
  [SCREENS.PROFILE]: undefined;
  [SCREENS.LOG_IN]: undefined;
};

export type ProfileStackParamListStackNavigationProp =
  NativeStackNavigationProp<ProfileStackParamList>;
