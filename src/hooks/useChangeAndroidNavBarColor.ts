import { Platform } from 'react-native';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import * as NavigationBar from 'expo-navigation-bar';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';

const darkNavBarScreens = [
  SCREENS.HOME,
  SCREENS.CHATS,
  SCREENS.GROUPS,
  SCREENS.PROFILE,
  SCREENS.CHAT,
  SCREENS.GROUP_CHAT,
  SCREENS.BACKUPS,
  SCREENS.CREATE_BACKUP,
  SCREENS.CONTACTS,
  SCREENS.SCAN_QR_CODE,
  SCREENS.GENERATE_QR_CODE,
];

const changeColor = async (newColor: string) => {
  try {
    await NavigationBar.setBackgroundColorAsync(newColor);
  } catch (e) {
    console.log(e);
  }
};

const useChangeAndroidNavBarColor = (color?: string) => {
  // TODO: Refactor this to be a provider.
  const route = useRoute();

  useFocusEffect(() => {
    if (Platform.OS === 'android') {
      if (color) {
        changeColor(color);
      } else if (darkNavBarScreens.includes(route.name as SCREENS)) {
        changeColor(colors.darkestBlue);
      } else {
        changeColor(colors.white);
      }
    }
  });
};

export default useChangeAndroidNavBarColor;
