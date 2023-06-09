import React from 'react';
import { StyleSheet, View, ImageBackground } from 'react-native';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';

const PinCodeView = () => {
  return (
    <ImageBackground
      style={styles.container}
      source={require('~assets/images/welcomeImage.png')}>
      <View style={styles.textContainer}>
        <Spacer vertical distance={'h4'} />
        <CustomText
          text={'Communicate better.'}
          variant={'h1'}
          weight={'semiBold'}
          color={colors.black}
        />
        <CustomText
          text={'Wherever.'}
          variant={'h1'}
          weight={'semiBold'}
          color={colors.black}
        />
        <Spacer vertical distance={'h6'} />
        <CustomText
          text={'Connect with your friends quickly and securely.'}
          variant={'h4'}
          weight={'light'}
          color={colors.darkGray}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button label={'Set Up'} onPress={() => {}} primary />
        <Spacer distance={'h2'} vertical />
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

export default PinCodeView;
