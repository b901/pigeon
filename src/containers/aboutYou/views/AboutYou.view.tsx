import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  MediaType,
} from 'react-native-image-picker';
import { KeyboardAvoidingScrollView } from 'react-native-keyboard-avoiding-scroll-view';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import CustomTextInput from '~components/CustomTextInput';
import ProfileImageSetter from '~components/ProfileImageSetter';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { SetUpStackNavigationProp } from '~types/navigation';
import { distances } from '~constants/distances';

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

  const handleMaybeLater = () => {
    navigation.navigate(SCREENS.TERMS_AND_CONDITIONS, {
      pin,
      biometricsEnabled,
    });
  };

  const renderCorrectButton = () => {
    if (enableNextButton) {
      return (
        <Button label={'Next'} onPress={handleSubmit(handleNext)} primary />
      );
    }

    return (
      <Button label={'Maybe later'} onPress={handleMaybeLater} secondary />
    );
  };

  const renderButton = () => {
    return (
      <View style={styles.buttonContainer}>
        {renderCorrectButton()}
        <Spacer distance={'h5'} vertical />
      </View>
    );
  };

  return (
    <KeyboardAvoidingScrollView
      style={styles.container}
      keyboardDismissMode={'none'}
      stickyFooter={renderButton()}>
      <View>
        <Spacer distance={'h5'} vertical />
        <View style={styles.avatarContainer}>
          <ProfileImageSetter
            handleSetAvatarImage={handleSetAvatarImage}
            avatar={avatar}
          />
        </View>
        <Spacer distance={'h4'} vertical />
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
    </KeyboardAvoidingScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: distances.h4,
  },
  buttonContainer: {
    width: '100%',
    paddingTop: distances.h5,
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  avatarContainer: {
    width: '100%',
    alignItems: 'center',
  },
  dropdownPickerContainer: {
    backgroundColor: colors.bluishWhiteLight,
    borderWidth: 1,
    borderRadius: distances.h6,
    borderColor: colors.bluishWhiteDark,
    paddingHorizontal: distances['h5.5'],
  },
});

export default AboutYouView;
