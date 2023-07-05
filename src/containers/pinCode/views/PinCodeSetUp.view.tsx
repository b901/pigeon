import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Vibration } from 'react-native';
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
import useGenerateMasterKey from '~hooks/useGenerateMasterKey';
import { RedWarning } from '~assets/icons';
import NotificationField from '~components/NotificationField';
import Button from '~components/Button';
import normalizeSize from '~utils/normalizeSize';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';

const CELL_COUNT = 6;

const WarningText = ({ notification }: { notification: string }) => (
  <CustomText
    color={colors.red}
    variant={'h6'}
    weight={'medium'}
    text={notification}
    textAlign={'center'}
  />
);

const InfoText = ({ notification }: { notification: string }) => (
  <CustomText
    color={colors.darkGray}
    variant={'h6'}
    weight={'medium'}
    text={notification}
    textAlign={'center'}
  />
);

const PinCodeSetUpView = () => {
  const { writeMasterKey } = useGenerateMasterKey();
  const [loading, setLoading] = useState(false);
  const navigation = useNavigation<SetUpStackNavigationProp>();
  const [pin, setPin] = useState('');
  const [savedPin, setSavedPin] = useState('');
  const [confirmationPin, setConfirmationPin] = useState('');
  const [notification, setNotification] = useState('');
  const offsetX = useSharedValue(0);
  const isInvalid = useSharedValue(false);

  const refPin = useRef(null);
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
    isInvalid.value = true;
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
    if (pin.length === CELL_COUNT) {
      setSavedPin(pin);
      setNotification('Please confirm your pin.');
    } else {
      setNotification('');
    }
  }, [pin]);

  useEffect(() => {
    if (confirmationPin.length === CELL_COUNT) {
      if (confirmationPin === savedPin) {
        setNotification('Pin code confirmed.');
        isInvalid.value = false;
      } else {
        setNotification('Pin code does not match.');
        startShake();
        setTimeout(() => {
          restart();
        }, 500);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confirmationPin]);

  const restart = () => {
    setPin('');
    setSavedPin('');
    setConfirmationPin('');
    setNotification('');
    // @ts-ignore
    refPin?.current?.focus();
    isInvalid.value = false;
  };

  const renderSymbol = (symbol: string) => {
    if (isInvalid.value) {
      return '';
    } else if (symbol) {
      return '●';
    } else {
      return '';
    }
  };

  const handleComplete = async () => {
    setLoading(true);
    await writeMasterKey(confirmationPin);
    setTimeout(() => {
      setLoading(false);
      navigation.navigate(SCREENS.BIOMETRICS);
    }, 500);
  };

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
                isInvalid.value && styles.invalidCell,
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
    );
  };

  const renderNotificationField = () => {
    if (
      notification &&
      confirmationPin.length === CELL_COUNT &&
      pin !== confirmationPin
    ) {
      return (
        <NotificationField
          icon={RedWarning}
          text={() => WarningText({ notification })}
        />
      );
    } else if (
      notification &&
      confirmationPin.length === CELL_COUNT &&
      pin === confirmationPin
    ) {
      return <NotificationField text={() => InfoText({ notification })} />;
    }
  };

  const renderButton = () => {
    if (confirmationPin && savedPin && confirmationPin === savedPin) {
      return (
        <View style={styles.buttonContainer}>
          <Button
            label={'Continue'}
            onPress={handleComplete}
            primary
            loading={loading}
          />
          <Spacer distance={'h2'} vertical />
        </View>
      );
    }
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
      {renderButton()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: normalizeSize(30),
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
