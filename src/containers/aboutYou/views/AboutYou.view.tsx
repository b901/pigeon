import React, { useEffect, useState } from 'react';
import {
  Keyboard,
  StyleSheet,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  MediaType,
} from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import CustomTextInput from '~components/CustomTextInput';
import ProfileImageSetter from '~components/ProfileImageSetter';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import normalizeSize from '~utils/normalizeSize';

const imageOptions = {
  mediaType: 'photo' as MediaType,
  includeBase64: true,
};

const AboutYouView = ({ route }: { route: any }) => {
  const { pin, biometricsEnabled } = route.params;
  const [avatar, setAvatar] = useState<any>('');
  const [enableNextButton, setEnableNextButton] = useState(false);
  const navigation = useNavigation<any>();

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      gender: '',
    },
  });

  const watchedFirstName = watch('firstName');

  useEffect(() => {
    if (watchedFirstName) {
      setEnableNextButton(true);
    } else {
      setEnableNextButton(false);
    }
  }, [watchedFirstName]);

  const handleSetAvatarImage = async () => {
    const result = await launchImageLibrary(imageOptions);
    if (result.assets) {
      setAvatar(
        `data:${result.assets[0].type};base64,${result.assets[0].base64}`,
      );
    }
  };

  const handleNext = (data: any) => {
    navigation.navigate(SCREENS.TERMS_AND_CONDITIONS, {
      pin,
      biometricsEnabled,
      firstName: data.firstName,
      lastName: data.lastName,
      avatar,
    });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.contentContainer}>
        <Spacer distance={'h4'} vertical />
        <View style={styles.avatarContainer}>
          <ProfileImageSetter
            handleSetAvatarImage={handleSetAvatarImage}
            avatar={avatar}
          />
        </View>
        <Spacer distance={'h4'} vertical />
        <View style={styles.formContainer}>
          <Controller
            control={control}
            render={({ field: { onChange, onBlur, value } }) => {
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
  avatarContainer: {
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
