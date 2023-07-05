import React, { useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import CustomTextInput from '~components/CustomTextInput';
import CustomDropdownPicker from '~components/CustomDropdownPicker';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { ArrowDown } from '~assets/icons';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import normalizeSize from '~utils/normalizeSize';

const PICKER_ITEMS = [
  { label: 'Male', value: 'male' },
  { label: 'Female', value: 'female' },
  { label: 'Other', value: 'other' },
];

const DropdownArrowDown = () => <ArrowDown />;
const DropdownArrowUp = () => <ArrowDown />;

const AboutYouView = ({ route }: { route: any }) => {
  const { pin, biometricsEnabled } = route.params;
  const [enableNextButton, setEnableNextButton] = useState(false);
  const navigation = useNavigation<any>();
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

  const handleNext = (data: any) => {
    navigation.navigate(SCREENS.TERMS_AND_CONDITIONS, {
      pin,
      biometricsEnabled,
      firstName: data.firstName,
      lastName: data.lastName,
      gender: data.gender(),
    });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.contentContainer}>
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
            render={({ field: { onChange, value } }) => {
              return (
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
              );
            }}
            name="gender"
          />
        </View>
        <View style={styles.buttonContainer}>
          <Button
            label={'Next'}
            onPress={handleSubmit(handleNext)}
            primary
            disabled={!enableNextButton}
          />
          <Spacer distance={'h5'} vertical />
          <Button
            label={'Maybe later'}
            onPress={() =>
              navigation.navigate(SCREENS.TERMS_AND_CONDITIONS, {
                pin,
                biometricsEnabled,
              })
            }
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
