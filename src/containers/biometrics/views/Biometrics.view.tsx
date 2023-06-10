import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { WelcomeScreenNavigationProp } from '~types/navigation';

const BiometricsView = () => {
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  return (
    <View style={styles.contentContainer}>
      <View style={styles.textContainer}>
        <Spacer vertical distance={'h6'} />
        <CustomText
          text={
            'Allow the app to use your devices biometrics to log you into the app.'
          }
          variant={'h4'}
          weight={'light'}
          color={colors.darkGray}
        />
      </View>
      <View style={styles.imageContainer}>
        <Image source={require('~assets/images/faceId.png')} />
      </View>
      <View style={styles.buttonContainer}>
        <Button label={'Allow'} onPress={() => {}} primary />
        <Spacer distance={'h5'} vertical />
        <Button
          label={'Maybe later'}
          onPress={() => navigation.navigate(SCREENS.ABOUT_YOU)}
          secondary
        />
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
