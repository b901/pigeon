import React, { useEffect, useState } from 'react';
import { StyleSheet, View, KeyboardAvoidingView, Platform } from 'react-native';
import { launchImageLibrary, MediaType } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import { useForm, Controller } from 'react-hook-form';
import CustomTextInput from '~components/CustomTextInput';
import ProfileImageSetter from '~components/ProfileImageSetter';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { distances } from '~constants/distances';
import normalizeSize from '~utils/normalizeSize';
import { getData } from '~utils/asyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';

const imageOptions = {
  mediaType: 'photo' as MediaType,
  includeBase64: true,
};

const AboutYouView = ({ route }: { route: any }) => {
  const { pin, biometricsEnabled } = route.params;
  const [avatar, setAvatar] = useState<any>('');
  const [enableContinueButton, setEnableContinueButton] = useState(false);
  const navigation = useNavigation<any>();

  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      displayName: '',
    },
  });

  const watchedDisplayName = watch('displayName');

  useEffect(() => {
    const getUserProfileIfExists = async () => {
      const profile = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      if (profile) {
        setAvatar(profile.avatar);
        setValue('displayName', profile.displayName);
      }
    };

    getUserProfileIfExists();
  }, [setValue]);

  useEffect(() => {
    if (watchedDisplayName) {
      setEnableContinueButton(true);
    } else {
      setEnableContinueButton(false);
    }
  }, [watchedDisplayName]);

  useEffect(() => {
    const beforeRemoveListener = navigation.addListener(
      'beforeRemove',
      (e: any) => {
        // Prevents going back by clicking back on Android.
        e.preventDefault();
      },
    );

    return () => beforeRemoveListener();
  }, [navigation]);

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
      displayName: data.displayName,
      avatar,
    });
  };

  const renderButton = () => {
    return (
      <View style={styles.buttonContainer}>
        <Button
          label={'Continue'}
          onPress={handleSubmit(handleNext)}
          primary
          disabled={!enableContinueButton}
        />
        <Spacer distance={'h4'} vertical />
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={normalizeSize(200)}>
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
                placeholder="Display name"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            );
          }}
          name="displayName"
        />
      </View>
      {renderButton()}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
    paddingHorizontal: distances.h4,
    justifyContent: 'space-between',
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
    borderRadius: distances.h6,
    borderColor: colors.bluishWhiteDark,
    paddingHorizontal: distances['h5.5'],
  },
});

export default AboutYouView;
