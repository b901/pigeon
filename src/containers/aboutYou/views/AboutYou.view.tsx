import React, { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import CustomText from '~components/CustomText';
import CustomTextInput from '~components/CustomTextInput';
import CustomDropdownPicker from '~components/CustomDropdownPicker';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { ArrowDown } from '~assets/icons';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { WelcomeScreenNavigationProp } from '~types/navigation';
import normalizeSize from '~utils/normalizeSize';

const PICKER_ITEMS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
];

const DropdownArrowDown = () => <ArrowDown />;
const DropdownArrowUp = () => <ArrowDown />;

const AboutYouView = () => {
  const [enableNextButton, setEnableNextButton] = useState(false);
  const navigation = useNavigation<WelcomeScreenNavigationProp>();
  const [open, setOpen] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      gender: '',
    },
  });

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.contentContainer}>
        <View style={styles.textContainer}>
          <Spacer vertical distance={'h6'} />
          <CustomText
            text={'Enter your basic information, so others can recognize you.'}
            variant={'h4'}
            weight={'light'}
            color={colors.darkGray}
          />
        </View>
        <Spacer distance={'h4'} vertical />
        <View style={styles.formContainer}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => {
              if (value) {
                setEnableNextButton(true);
              } else {
                setEnableNextButton(false);
              }
              return (
                <CustomTextInput
                  placeholder="First name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              );
            }}
            name="firstName"
          />
          <Spacer distance={'h5'} vertical />
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => {
              return (
                <CustomTextInput
                  placeholder="Last name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              );
            }}
            name="lastName"
          />
          <Spacer distance={'h5'} vertical />
          <Controller
            control={control}
            render={({ field: { onChange, value } }) => (
              <CustomDropdownPicker
                placeholder={'Gender'}
                closeAfterSelecting
                open={open}
                value={value}
                items={PICKER_ITEMS}
                setOpen={setOpen}
                setValue={onChange}
                ArrowDownIconComponent={DropdownArrowDown}
                ArrowUpIconComponent={DropdownArrowUp}
              />
            )}
            name="gender"
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            label={'Next'}
            onPress={() => {}}
            primary
            disabled={!enableNextButton}
          />
          <Spacer distance={'h5'} vertical />
          <Button
            label={'Maybe later'}
            onPress={() => navigation.navigate(SCREENS.TERMS_AND_CONDITIONS)}
            secondary
          />
          <Spacer distance={'h2'} vertical />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  formContainer: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: 30,
  },
  textContainer: {
    width: '100%',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  dropdownPickerContainer: {
    backgroundColor: colors.bluishWhiteLight,
    borderWidth: 1,
    borderRadius: normalizeSize(10),
    borderColor: colors.bluishWhiteDark,
    paddingHorizontal: normalizeSize(15),
  },
});

export default AboutYouView;
