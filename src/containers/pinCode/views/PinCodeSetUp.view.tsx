import React, { useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { colors } from '~constants/colors';
import { useNavigation } from '@react-navigation/native';
import {
  CodeField,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import NotificationField from '~components/NotificationField';
import Button from '~components/Button';
import normalizeSize from '~utils/normalizeSize';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';

const CELL_COUNT = 6;

const PinCodeSetUpView = () => {
  const navigation = useNavigation<SetUpStackNavigationProp>();
  const [pin, setPin] = useState('');
  const [savedPin, setSavedPin] = useState('');
  const [confirmationPin, setConfirmationPin] = useState('');
  const [notification, setNotification] = useState('');

  // const refPin = useBlurOnFulfill({ value: pin, cellCount: CELL_COUNT });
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
      } else {
        setNotification('Pin code does not match.');
        setTimeout(() => {
          restart();
        }, 1500);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [confirmationPin]);

  const restart = () => {
    setPin('');
    setSavedPin('');
    setConfirmationPin('');
    setNotification('');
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
            <View
              key={index}
              style={[styles.cell, isFocused && styles.focusCell]}
              onLayout={getCellOnLayoutHandlerConfirmationPin(index)}>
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
    }

    return (
      <CodeField
        {...props}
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
    if (notification) {
      return (
        <NotificationField
          Text={
            <CustomText
              color={colors.darkGray}
              variant={'h6'}
              weight={'medium'}
              text={notification}
            />
          }
        />
      );
    }
  };

  const renderButton = () => {
    if (confirmationPin && savedPin && confirmationPin === savedPin) {
      return (
        <View style={styles.buttonContainer}>
          <Button
            label={'Continue'}
            onPress={() => navigation.navigate(SCREENS.BIOMETRICS)}
            primary
          />
          <Spacer distance={'h2'} vertical />
        </View>
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.pinContainer}>
        <Spacer vertical distance={'h6'} />
        <CustomText
          text={
            'This pin code will be used every time you want to log in into your Pigeon account.'
          }
          variant={'h6'}
          weight={'light'}
          color={colors.darkGray}
        />
        <Spacer vertical distance={'h2'} />
        {renderCodeField()}
        <Spacer vertical distance={'h4'} />
        {renderNotificationField()}
      </View>
      {renderButton()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 30,
    justifyContent: 'space-between',
  },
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
    fontSize: 24,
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
  text: {
    fontSize: 24,
  },
});

export default PinCodeSetUpView;
