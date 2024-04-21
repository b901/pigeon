import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Vibration,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { colors } from '~constants/colors';
import { useNavigation } from '@react-navigation/native';
import {
  CodeField,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { RedWarning } from '~assets/icons';
import NotificationField from '~components/NotificationField';
import Button from '~components/Button';
import normalizeSize from '~utils/normalizeSize';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import { distances } from '~constants/distances';
import { useBiometricsAuth } from '~hooks/useBiometricsAuth.ts';

const CELL_COUNT = 6;

enum NOTIFICATION_STRINGS {
  CONFIRM_PIN = 'Please confirm your pin.',
  PIN_NOT_MATCH = 'Pin does not match.',
  PIN_CONFIRMED = 'Pin confirmed.',
}

const PinCodeSetUpView = () => {
  const [loading, setLoading] = useState(false);
  const [screenLoading, setScreenLoading] = useState(true);
  const navigation = useNavigation<SetUpStackNavigationProp>();
  const [pin, setPin] = useState('');
  const [savedPin, setSavedPin] = useState('');
  const [confirmationPin, setConfirmationPin] = useState('');
  const [notification, setNotification] = useState('');
  const [isInvalid, setIsInvalid] = useState(false);
  const offsetX = useSharedValue(0);
  const refPin = useRef(null);
  const { hasHardware } = useBiometricsAuth();

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: pin,
    setValue: setPin,
  });

  const refConfirmationPin = useBlurOnFulfill({
    value: confirmationPin,
    cellCount: CELL_COUNT,
  });

  const [propsConfirmationPin, getCellOnLayoutHandlerConfirmationPin] =
    useClearByFocusCell({
      value: confirmationPin,
      setValue: setConfirmationPin,
    });

  const shakeAnimationStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: offsetX.value }],
    };
  });

  const startShake = () => {
    Vibration.vibrate([500]); // TODO: check why this doesn't work
    setIsInvalid(true);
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
    const beforeRemoveListener = navigation.addListener('beforeRemove', e => {
      // Prevents going back by clicking back on Android.
      e.preventDefault();
    });

    return () => beforeRemoveListener();
  }, [navigation]);

  useEffect(() => {
    // On iOS, there is a known issue of screen stuttering when navigating to it and focusing on the input field.
    // This is a workaround to fix that issue, until the issue is resolved in the library.
    if (Platform.OS === 'ios') {
      const transitionEndListener = navigation.addListener(
        'transitionEnd',
        _e => {
          // @ts-ignore
          refPin?.current?.focus();
          setScreenLoading(false);
        },
      );

      return () => transitionEndListener();
    }
  }, [navigation]);

  useEffect(() => {
    if (pin.length === CELL_COUNT) {
      setSavedPin(pin);
      setNotification(NOTIFICATION_STRINGS.CONFIRM_PIN);
    } else {
      setNotification('');
    }
  }, [pin]);

  useEffect(() => {
    if (confirmationPin.length === CELL_COUNT) {
      if (confirmationPin === savedPin) {
        setNotification(NOTIFICATION_STRINGS.PIN_CONFIRMED);
        setIsInvalid(false);
      } else {
        setNotification(NOTIFICATION_STRINGS.PIN_NOT_MATCH);
        startShake();
        setTimeout(() => {
          restart();
        }, 500);
      }
    }

    if (notification === NOTIFICATION_STRINGS.PIN_CONFIRMED) {
      setNotification('');
    }
    // TODO: Inspect why adding savedPin and notification to the dependencies array causes an infinite loop of re-renders.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confirmationPin]);

  const restart = () => {
    setPin('');
    setSavedPin('');
    setConfirmationPin('');
    setNotification('');
    // @ts-ignore
    refPin?.current?.focus();
    setIsInvalid(false);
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

  const handleComplete = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (hasHardware) {
        // @ts-ignore
        navigation.navigate(SCREENS.BIOMETRICS, { pin: confirmationPin });
      } else {
        // @ts-ignore
        navigation.navigate(SCREENS.ABOUT_YOU, {
          pin: confirmationPin,
          biometricsEnabled: false,
        });
      }
    }, 500);
  };

  const renderInfoText = () => (
    <CustomText
      color={colors.darkGray}
      variant={'h6'}
      weight={'medium'}
      text={notification}
      textAlign={'center'}
    />
  );

  const renderWarningText = () => (
    <CustomText
      color={colors.red}
      variant={'h6'}
      weight={'medium'}
      text={notification}
      textAlign={'center'}
    />
  );

  const renderCodeField = () => {
    if (savedPin) {
      return (
        <CodeField
          ref={refConfirmationPin}
          {...propsConfirmationPin}
          caretHidden={true}
          value={confirmationPin}
          onChangeText={setConfirmationPin}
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
              onLayout={getCellOnLayoutHandlerConfirmationPin(index)}>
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
      );
    }

    return (
      <CodeField
        {...props}
        ref={refPin}
        autoFocus={Platform.OS === 'android'}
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
    );
  };

  const renderNotificationField = () => {
    if (notification === NOTIFICATION_STRINGS.PIN_NOT_MATCH) {
      return <NotificationField icon={RedWarning} text={renderWarningText()} />;
    } else if (
      notification === NOTIFICATION_STRINGS.PIN_CONFIRMED ||
      notification === NOTIFICATION_STRINGS.CONFIRM_PIN
    ) {
      return <NotificationField text={renderInfoText()} />;
    }
  };

  const renderButton = () => {
    const buttonDisabled =
      confirmationPin && savedPin && confirmationPin === savedPin;
    return (
      <View style={styles.buttonContainer}>
        <Button
          label={'Continue'}
          onPress={handleComplete}
          primary
          loading={loading}
          disabled={!buttonDisabled}
        />
        <Spacer distance={'h4'} vertical />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.pinContainer}>
        <Spacer vertical distance={'h2'} />
        {renderCodeField()}
        <Spacer vertical distance={'h4'} />
        <View style={styles.notificationContainer}>
          {renderNotificationField()}
        </View>
      </View>
      {Platform.OS === 'ios' && screenLoading && (
        <ActivityIndicator size={'large'} color={colors.primaryBlue} />
      )}
      {renderButton()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: distances.h4,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notificationContainer: { width: '100%', alignItems: 'center' },
  pinContainer: {
    width: '100%',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  cell: {
    width: normalizeSize(42),
    height: normalizeSize(58),
    borderRadius: distances.h6,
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
  invalidCell: {
    borderColor: colors.red,
    backgroundColor: colors.pink,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: normalizeSize(24),
  },
});

export default PinCodeSetUpView;
