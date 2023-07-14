import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import {
  CodeField,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { useBiometricsAuth } from '~hooks/useBiometricsAuth';
import WarningModal from '~components/WarningModal';
import CustomText from '~components/CustomText';
import InteractionHelperButton from '~components/InteractionHelperButton';
import Spacer from '~components/Spacer';
import IconButton from '~components/IconButton';
import {
  LargeBlueCheckmark,
  RoundFingerprint,
  RedWarning,
} from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { useAuth } from '~providers/AuthProvider';

const CELL_COUNT = 6;

const LogInView = () => {
  useChangeAndroidNavBarColor();
  const { showAuthenticationDialog } = useBiometricsAuth();
  const { getData } = useAsyncStorage();
  const { logIn } = useAuth();
  const [switchToPin, setSwitchToPin] = useState(false);
  const [biometricsEnabled, setBiometricsEnabled] = useState<any>(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [pin, setPin] = useState('');
  const refPin = useBlurOnFulfill({
    value: pin,
    cellCount: CELL_COUNT,
  });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: pin,
    setValue: setPin,
  });

  useEffect(() => {
    const checkIfBiometricsEnabled = async () => {
      const biometricsEnabledDuringSetUp = await getData(
        ASYNC_STORAGE_KEYS.BIOMETRICS_ENABLED,
      );

      if (biometricsEnabledDuringSetUp) {
        setBiometricsEnabled(true);
      }
    };

    checkIfBiometricsEnabled();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (pin.length === CELL_COUNT) {
      logIn({ enteredPin: pin });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  const handleBiometricsDialogue = async () => {
    const biometricsAuthenticated = await showAuthenticationDialog();
    await logIn({ authByBiometrics: biometricsAuthenticated });
  };

  const handleSwitchToPin = () => {
    setSwitchToPin(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  const handleOpenModal = () => {
    setModalVisible(true);
  };

  const renderFingerprintUI = () => {
    return (
      <>
        <View style={styles.checkmarkContainer}>
          {/*<LargeBlueCheckmark />*/}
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
        {biometricsEnabled && (
          <View style={styles.fingerprintButtonContainer}>
            <IconButton
              icon={RoundFingerprint}
              onPress={handleBiometricsDialogue}
            />
          </View>
        )}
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
        <View style={styles.blueCheckmarkPinContainer}>
          {/*<LargeBlueCheckmark />*/}
        </View>
        <WarningModal
          icon={RedWarning}
          modalVisible={modalVisible}
          buttonText={'I understand'}
          text={
            "You've entered incorrect passcode 3 times in a very short time, your profile is locked. Try again in 15 minutes. \n\n Any further incorrect passcode entry will lock your account for a longer period of time."
          }
          closeModal={handleCloseModal}
        />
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
      {switchToPin ? renderPinUI() : renderFingerprintUI()}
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
