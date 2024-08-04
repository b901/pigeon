import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

import { useTranslation } from '~providers/LanguageSwitchProvider';

const Welcome = () => {
  const { t } = useTranslation();
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<SetUpStackNavigationProp>();

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <CustomText
          text={t('welcomeScreen.communicateBetter')}
          variant={'h1'}
          weight={'semiBold'}
          color={colors.black}
        />
        <CustomText
          text={t('welcomeScreen.connectWithFriends')}
          variant={'h6'}
          weight={'light'}
          color={colors.darkGray}
        />
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.btn}>
          <Button
            label={t('welcomeScreen.setUp')}
            onPress={() => navigation.navigate(SCREENS.PIN_CODE_SET_UP)}
            primary
          />
        </View>
        <View style={styles.btn}>
          <Button
            label={t('welcomeScreen.restoreBackup')}
            onPress={() => navigation.navigate(SCREENS.PIN_CODE_SET_UP)}
            secondary
          />
        </View>
        <Spacer distance={'h4'} vertical />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'space-between',
  },
  textContainer: {
    paddingHorizontal: 30,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  btn: {
    marginVertical: 7.5,
  },
});

export default Welcome;
