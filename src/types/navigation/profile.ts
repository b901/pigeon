import SCREENS from '~constants/screens';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export type ProfileStackParamList = {
  [SCREENS.BACKUP_PHRASE]: undefined;
};

export type ProfileStackParamListStackNavigationProp =
  NativeStackNavigationProp<ProfileStackParamList>;
