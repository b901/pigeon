import React from 'react';
import { StyleSheet, View, ImageBackground } from 'react-native';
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
   const { t, changeLanguage } = useTranslation();
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<SetUpStackNavigationProp>();

  return (
    <ImageBackground
      style={styles.container}
      source={require('~assets/images/welcomeImage.png')}>
      <View style={styles.textContainer}>
        <CustomText
          text={t('Communicate better')}
          variant={'h1'}
          weight={'semiBold'}
          color={colors.black}
        />
        <CustomText
          text={t('Connect with your friends quickly and securely.')}
          variant={'h6'}
          weight={'light'}
          color={colors.darkGray}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          label={t('Set Up')}
          onPress={() => navigation.navigate(SCREENS.PIN_CODE_SET_UP)}
          primary
        />
        <Spacer distance={'h5'} vertical />
      </View>
    </ImageBackground>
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
});

export default Welcome;
