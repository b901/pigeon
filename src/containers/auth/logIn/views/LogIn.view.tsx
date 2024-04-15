import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Vibration } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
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
import { RoundFingerprint, RedWarning } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import {
  ASYNC_STORAGE_KEYS,
  PUSH_NOTIFICATIONS_MESSAGE_TYPES,
} from '~constants/keys';
import { useAuth } from '~providers/AuthProvider';
import NotificationField from '~components/NotificationField';
import Avatar from '~components/Avatar';
import { getData, setData } from '~utils/asyncStorage.ts';

import { useTranslation } from '~providers/LanguageSwitchProvider';
import messaging from '@react-native-firebase/messaging';
import SCREENS from '~constants/screens.ts';

enum NOTIFICATION_STRINGS {
  INVALID_PIN = 'The pin you entered is invalid. Please try again.',
}

const CELL_COUNT = 6;

const LogInView = () => {
  useChangeAndroidNavBarColor();
  const { showAuthenticationDialog } = useBiometricsAuth();
  const { logIn } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [switchToPin, setSwitchToPin] = useState(false);
  const [biometricsEnabled, setBiometricsEnabled] = useState<any>(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [pin, setPin] = useState('');
  const [notification, setNotification] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);
  const refPin = useBlurOnFulfill({
    value: pin,
    cellCount: CELL_COUNT,
  });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: pin,
    setValue: setPin,
  });
  const offsetX = useSharedValue(0);
  const { t } = useTranslation();

  const restart = () => {
    setPin('');
    refPin?.current?.focus();
    setIsInvalid(false);
    setNotification('');
  };

  const shakeAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: offsetX.value }],
    };
  });

  const startShake = () => {
    setIsInvalid(true);
    Vibration.vibrate([500]);
    offsetX.value = withRepeat(
      withSequence(
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(0, { duration: 50 }),
      ),
      1,
    );
  };

  useEffect(() => {
    messaging()
      .getInitialNotification()
      .then(async initialNotification => {
        if (
          initialNotification?.data?.messageType ===
          PUSH_NOTIFICATIONS_MESSAGE_TYPES.NEW_CONNECTION
        ) {
          await setData(ASYNC_STORAGE_KEYS.TRIGGER_GET_NEW_CONNECTIONS, {
            triggerGetNewAcceptedConnections: true,
          });
        }
      });
  }, []);

  useEffect(() => {
    const checkIfBiometricsEnabled = async () => {
      const biometricsEnabledDuringSetUp = await getData(
        ASYNC_STORAGE_KEYS.BIOMETRICS_ENABLED,
      );

      const profileData = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      setProfile(profileData);

      if (biometricsEnabledDuringSetUp) {
        setBiometricsEnabled(true);
      }
    };

    checkIfBiometricsEnabled();
  }, []);

  useEffect(() => {
    const handleLogIn = async () => {
      if (pin.length === CELL_COUNT) {
        const pinSuccess = await logIn({ enteredPin: pin });

        if (!pinSuccess) {
          setNotification(NOTIFICATION_STRINGS.INVALID_PIN);
          startShake();
          setTimeout(() => {
            restart();
          }, 500);
        }
      }
    };

    handleLogIn();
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

  const renderWarningText = () => (
    <CustomText
      color={colors.red}
      variant={'h6'}
      weight={'medium'}
      text={notification}
      textAlign={'center'}
    />
  );

  const renderNotificationField = () => {
    if (notification === NOTIFICATION_STRINGS.INVALID_PIN) {
      return <NotificationField icon={RedWarning} text={renderWarningText()} />;
    }
  };

  const renderFingerprintUI = () => {
    return (
      <>
        <View style={styles.infoTextContainer}>
          <CustomText
            text={t('login.touchFingerPrint')}
            variant={'h6'}
            color={colors.darkGray}
            weight={'regular'}
            textAlign={'center'}
          />
        </View>
        <Spacer distance={'h5'} vertical />
        <InteractionHelperButton
          onPress={handleSwitchToPin}
          label={t('login.usePin')}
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

  const renderSymbol = (symbol: string) => {
    if (isInvalid) {
      return '';
    } else if (symbol) {
      return '●';
    } else {
      return '';
    }
  };

  const renderPinUI = () => {
    return (
      <>
        <Spacer distance={'h5'} vertical />
        <View style={styles.infoTextContainer}>
          <View style={styles.infoTextInnerContainer}>
            <CustomText
              text={t('login.enterPin')}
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
              <Animated.View
                key={index}
                style={[
                  styles.cell,
                  shakeAnimationStyle,
                  isFocused && styles.focusCell,
                  isInvalid && styles.invalidCell,
                ]}
                onLayout={getCellOnLayoutHandler(index)}>
                <View style={styles.textContainer}>
                  <CustomText
                    text={renderSymbol(symbol)}
                    variant={'h6'}
                    weight={'regular'}
                    color={colors.primaryBlue}
                  />
                </View>
              </Animated.View>
            )}
          />
        </View>
        <Spacer vertical distance={'h4'} />
        <View style={styles.notificationContainer}>
          {renderNotificationField()}
        </View>
        <WarningModal
          icon={RedWarning}
          modalVisible={modalVisible}
          buttonText={t('iUndrestand')}
          text={t('login.incorrectPasscode')}
          closeModal={handleCloseModal}
        />
      </>
    );
  };

  const renderPinOrBiometricsUI = () => {
    if (switchToPin || !biometricsEnabled) {
      return renderPinUI();
    } else {
      return renderFingerprintUI();
    }
  };

  const displayName = profile?.displayName;
  const avatar = profile?.avatar;

  return (
    <View style={styles.container}>
      <Avatar avatar={{ uri: avatar }} variant={'h2'} />
      <Spacer distance={'h6'} vertical />
      <CustomText
        text={t('login.hello, ') + displayName}
        variant={'h2'}
        color={colors.black}
        weight={'semiBold'}
      />
      <Spacer distance={'h6'} vertical />
      {renderPinOrBiometricsUI()}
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
  infoTextContainer: {
    maxWidth: normalizeSize(300),
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTextInnerContainer: {
    maxWidth: normalizeSize(300),
    justifyContent: 'center',
    alignItems: 'center',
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
  innerPinContainer: {
    width: '100%',
  },
  invalidCell: {
    borderColor: colors.red,
    backgroundColor: colors.pink,
  },
  notificationContainer: {
    flex: 1,
    alignItems: 'center',
  },
  pinCheckLoading: {
    justifyContent: 'center',
  },
});

export default LogInView;
