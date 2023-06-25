import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import CustomText from '~components/CustomText';
import { BlueWarning } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const CreateBackupView = () => {
  useChangeAndroidNavBarColor();
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Spacer distance={'h5'} vertical />
        <View style={styles.topText}>
          <CustomText
            variant={'h2'}
            text={'Create a backup to access all your data'}
            weight={'medium'}
            color={colors.black}
            textAlign={'center'}
          />
        </View>
        <Spacer distance={'h2'} vertical />
        <View style={styles.qrCodeContainer} />
        <Spacer distance={'h3'} vertical />
        <Pressable>
          <View style={styles.statusContainer}>
            <CustomText
              variant={'h7'}
              text={'Copy to clipboard'}
              weight={'medium'}
              color={colors.shadowBlue}
            />
          </View>
        </Pressable>
        <Spacer distance={'h3'} vertical />
        <View style={styles.bottomText}>
          <BlueWarning />
          <Spacer distance={'h6'} vertical />
          <CustomText
            variant={'h5'}
            text={
              'Make sure not to lose your backup restore key or you will not be able to regain access to your data!'
            }
            weight={'regular'}
            color={colors.darkGray}
            textAlign={'center'}
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button onPress={() => {}} label={'Save'} ternary />
      </View>
      <Spacer distance={'h1'} vertical />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  innerContainer: { flex: 1, alignItems: 'center' },
  qrCodeContainer: {
    width: normalizeSize(300),
    height: normalizeSize(100),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bluishWhiteLight,
    borderRadius: normalizeSize(10),
  },
  topText: {
    maxWidth: normalizeSize(300),
  },
  bottomText: {
    maxWidth: normalizeSize(300),
    alignItems: 'center',
  },
  statusContainer: {
    paddingHorizontal: normalizeSize(24),
    paddingVertical: normalizeSize(6),
    borderRadius: 50,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
  },
});

export default CreateBackupView;
