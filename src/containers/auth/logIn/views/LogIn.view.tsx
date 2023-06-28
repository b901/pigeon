import React, { useRef, useState } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import CustomText from '~components/CustomText';
import IconButton from '~components/IconButton';
import { LargeBlueCheckmark, RoundFingerprint } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import InteractionHelperButton from '~components/InteractionHelperButton';
import Spacer from '~components/Spacer';
import {
  CodeField,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const CELL_COUNT = 6;

const LogInView = () => {
  useChangeAndroidNavBarColor();
  const [switchToPin, setSwitchToPin] = useState(false);
  const [pin, setPin] = useState('');
  const refPin = useBlurOnFulfill({
    value: pin,
    cellCount: CELL_COUNT,
  });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: pin,
    setValue: setPin,
  });

  const handleSwitchToPin = () => {
    setSwitchToPin(true);
  };

  const renderFingerprintUI = () => {
    return (
      <>
        <View style={styles.checkmarkContainer}>
          <LargeBlueCheckmark />
        </View>
        <View style={styles.infoTextContainer}>
          <CustomText
            text={
              'Touch the fingerprint sensor bellow to verify your fingerprint.'
            }
            variant={'h6'}
            color={colors.darkGray}
            weight={'regular'}
            textAlign={'center'}
          />
        </View>
        <Spacer distance={'h5'} vertical />
        <InteractionHelperButton
          onPress={handleSwitchToPin}
          label={'Use PIN instead'}
        />
        <View style={styles.fingerprintButtonContainer}>
          <IconButton icon={RoundFingerprint} onPress={() => {}} />
        </View>
      </>
    );
  };

  const renderPinUI = () => {
    return (
      <>
        <Spacer distance={'h5'} vertical />
        <View style={styles.infoTextContainer}>
          <View style={styles.infoTextInnerContainer}>
            <CustomText
              text={'Enter your PIN to log in.'}
              variant={'h6'}
              color={colors.darkGray}
              weight={'regular'}
              textAlign={'center'}
            />
          </View>
        </View>
        <Spacer distance={'h5'} vertical />
        <View style={styles.innerPinContainer}>
          <CodeField
            {...props}
            ref={refPin}
            autoFocus={true}
            caretHidden={true}
            value={pin}
            onChangeText={setPin}
            cellCount={CELL_COUNT}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({ index, symbol, isFocused }) => (
              <View
                key={index}
                style={[styles.cell, isFocused && styles.focusCell]}
                onLayout={getCellOnLayoutHandler(index)}>
                <View style={styles.textContainer}>
                  <CustomText
                    text={symbol ? '●' : ''}
                    variant={'h6'}
                    weight={'regular'}
                    color={colors.primaryBlue}
                  />
                </View>
              </View>
            )}
          />
        </View>
        {/*<Spacer distance={'h1'} vertical />*/}
        <View style={styles.blueCheckmarkPinContainer}>
          <LargeBlueCheckmark />
        </View>
      </>
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('~assets/images/profileAvatarPlaceholder.png')}
        style={styles.avatar}
      />
      <CustomText
        text={'Good evening, John'}
        variant={'h2'}
        color={colors.black}
        weight={'semiBold'}
      />
      {true ? renderPinUI() : renderFingerprintUI()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    paddingHorizontal: normalizeSize(30),
  },
  avatar: {
    width: normalizeSize(150),
    height: normalizeSize(150),
  },
  infoTextContainer: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextInnerContainer: {
    maxWidth: normalizeSize(300),
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkContainer: {
    width: '100%',
    height: normalizeSize(200),
    alignItems: 'center',
    justifyContent: 'center',
  },
  fingerprintButtonContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cell: {
    width: normalizeSize(42),
    height: normalizeSize(58),
    borderRadius: normalizeSize(10),
    borderWidth: 1,
    fontSize: normalizeSize(24),
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  focusCell: {
    borderColor: colors.bluishWhiteLight,
    backgroundColor: colors.bluishWhiteDark,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blueCheckmarkPinContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerPinContainer: {
    width: '100%',
  },
});

export default LogInView;
