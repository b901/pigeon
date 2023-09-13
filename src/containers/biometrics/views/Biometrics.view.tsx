import React, { useState } from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import { useBiometricsAuth } from '~hooks/useBiometricsAuth';
import { useLoading } from '~providers/LoadingProvider';
import { distances } from '~constants/distances';

const BiometricsView: React.FC<any> = ({ route }) => {
  const { pin } = route.params;
  const navigation = useNavigation<any>();
  const { loading, setLoading } = useLoading();
  const [isBioEnabled, setIsBioEnabled] = useState<any>(false);
  const { showAuthenticationDialog } = useBiometricsAuth();

  const handleBiometricsDialog = async () => {
    setLoading(true);
    const biometricsEnabled = await showAuthenticationDialog();
    setIsBioEnabled(biometricsEnabled);
    setLoading(false);
    if (biometricsEnabled) {
      navigation.navigate(SCREENS.ABOUT_YOU, { pin, biometricsEnabled });
    }
  };

  const handleMaybeLater = async () => {
    navigation.navigate(SCREENS.ABOUT_YOU, {
      pin,
      biometricsEnabled: isBioEnabled,
    });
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
        <Spacer distance={'h5'} vertical />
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
    paddingHorizontal: distances.h4,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
});

export default BiometricsView;
