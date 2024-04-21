import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Image, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { useBiometricsAuth } from '~hooks/useBiometricsAuth';
import { distances } from '~constants/distances';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { BlueWarning } from '~assets/icons';
import CustomText from '~components/CustomText.tsx';
import normalizeSize from '~utils/normalizeSize.ts';

const BiometricsView: React.FC<any> = ({ route }) => {
  const { pin } = route.params;
  const navigation = useNavigation<any>();
  const [loading, setLoading] = useState(false);
  const { showAuthenticationDialog, isEnrolled } = useBiometricsAuth();
  const { t } = useTranslation();

  useEffect(() => {
    const beforeRemoveListener = navigation.addListener(
      'beforeRemove',
      (e: any) => {
        // Prevents going back by clicking back on Android.
        e.preventDefault();
      },
    );

    return () => beforeRemoveListener();
  }, [navigation]);

  const handleBiometricsDialog = async () => {
    setLoading(true);
    if (isEnrolled) {
      const biometricsEnabled = await showAuthenticationDialog();
      setLoading(false);
      if (biometricsEnabled) {
        navigation.navigate(SCREENS.ABOUT_YOU, { pin, biometricsEnabled });
      }
    } else {
      await Linking.openSettings();
      setLoading(false);
    }
  };

  const handleMaybeLater = async () => {
    navigation.navigate(SCREENS.ABOUT_YOU, {
      pin,
      biometricsEnabled: false,
    });
  };

  const renderWarning = () => {
    return (
      <View style={styles.warningContainer}>
        <BlueWarning />
        <Spacer distance={'h5.5'} vertical />
        <CustomText
          color={colors.shadowBlue}
          variant={'h6'}
          weight={'medium'}
          text={
            'Biometric features are not yet enabled on your device. Please set up biometric authentication in your device settings.'
          }
          textAlign={'center'}
        />
        <Spacer distance={'h4'} vertical />
      </View>
    );
  };

  return (
    <View style={styles.contentContainer}>
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          resizeMode={'contain'}
          source={require('~assets/images/chooseBiometrics.png')}
        />
        {!isEnrolled && renderWarning()}
      </View>
      <View style={styles.buttonContainer}>
        <Button
          label={isEnrolled ? t('allow') : t('goToSettings')}
          loading={loading}
          onPress={handleBiometricsDialog}
          primary
        />
        <Spacer distance={'h5'} vertical />
        <Button label={t('maybeLater')} onPress={handleMaybeLater} secondary />
        <Spacer distance={'h4'} vertical />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '50%',
  },
  textContainer: {
    paddingHorizontal: distances.h4,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  warningContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingHorizontal: normalizeSize(60),
  },
});

export default BiometricsView;
