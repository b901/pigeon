import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import { useBiometricsAuth } from '~hooks/useBiometricsAuth';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { BIOMETRICS_ENABLED } from '~constants/keys';

const BiometricsView = () => {
  const navigation = useNavigation<SetUpStackNavigationProp>();
  const [loading, setLoading] = useState(false);
  const { authenticate } = useBiometricsAuth();
  const { setData } = useAsyncStorage();

  const handleBiometricsDialog = async () => {
    setLoading(true);
    const result = await authenticate();
    setLoading(false);
    if (result) {
      navigation.navigate(SCREENS.ABOUT_YOU);
    }
  };

  const handleMaybeLater = async () => {
    await setData(BIOMETRICS_ENABLED, false);
    navigation.navigate(SCREENS.ABOUT_YOU);
  };

  return (
    <View style={styles.contentContainer}>
      <View style={styles.imageContainer}>
        <Image source={require('~assets/images/faceId.png')} />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          label={'Allow'}
          loading={loading}
          onPress={handleBiometricsDialog}
          primary
        />
        <Spacer distance={'h5'} vertical />
        <Button label={'Maybe later'} onPress={handleMaybeLater} secondary />
        <Spacer distance={'h2'} vertical />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: colors.white,
  },
  textContainer: {
    paddingHorizontal: 30,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
});

export default BiometricsView;
