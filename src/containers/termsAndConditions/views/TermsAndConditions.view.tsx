import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import Button from '~components/Button';
import CustomCheckBox from '~components/CustomCheckBox';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { useAuth } from '~providers/AuthProvider';
import { useProfile } from '~providers/ProfileProvider';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { distances } from '~constants/distances';
import { useTranslation } from '~providers/LanguageSwitchProvider';

const TERMS_AND_CONDITIONS =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate massa sit amet interdum placerat. Maecenas pharetra orci enim, ut vestibulum ante finibus ac. Suspendisse commodo urna nibh, ac vulputate tellus tincidunt vel. Donec mattis elit vitae urna iaculis, nec malesuada sapien rhoncus. Aliquam orci mauris, congue et odio quis, rutrum tristique urna. Aliquam placerat sapien leo, nec faucibus ipsum pulvinar vel. Nunc sollicitudin nisi in semper posuere.\n' +
  'Aenean placerat a orci pharetra placerat. Integer fermentum tincidunt elit, sed tristique sem fermentum vel. Aenean vestibulum mattis rutrum. Nulla aliquam scelerisque nunc quis facilisis. Nulla convallis vestibulum tortor. Vestibulum blandit nec turpis ut congue. Donec sit amet volutpat dui. Nam nec dui justo. Etiam quis cursus lacus, a placerat nibh. Duis volutpat sollicitudin metus eget consectetur. Nunc eget tempor arcu. Morbi ligula augue, vestibulum sed turpis ut, hendrerit viverra massa. In congue, ligula vel tincidunt tempor, nulla lacus consequat tellus, in cursus diam mi a nulla. Mauris faucibus at mi id vulputate. Vivamus venenatis nisl et metus convallis maximus. Integer commodo placerat tincidunt. Mauris nisi magna, blandit sed ligula vel, sodales vestibulum mi. Donec sagittis cursus nisi, id porttitor mi ultrices ac. Nulla quis orci nisl. Donec sollicitudin eros mauris, at pellentesque lectus sollicitudin ac. Proin';

const TermsAndConditionsView = ({ route }: { route: any }) => {
  const { pin, biometricsEnabled, displayName, avatar } = route?.params;
  const [loading, setLoading] = useState(false);
  const { createProfile } = useProfile();
  const { setData } = useAsyncStorage();
  const { setUp } = useAuth();
  const [isAgreedToTC, setIsAgreedToTC] = useState(false);
   
  const { t } = useTranslation();

  const handleFinish = async () => {
    setLoading(true);
    await setData(ASYNC_STORAGE_KEYS.BIOMETRICS_ENABLED, biometricsEnabled);
    await createProfile({
      displayName,
      avatar,
    });
    await setUp(pin);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Spacer distance={'h3'} vertical />
        <View style={styles.scrollViewContainer}>
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollViewContentContainer}>
            <CustomText
              text={TERMS_AND_CONDITIONS}
              variant={'h6'}
              weight={'regular'}
              color={colors.charcoalBlack}
            />
          </ScrollView>
          <LinearGradient
            pointerEvents={'none'}
            colors={['rgba(255, 255, 255, 0)', colors.bluishWhiteLight]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.75 }}
            style={styles.gradient}
          />
        </View>
      </View>
      <View style={styles.checkboxContainer}>
        <CustomCheckBox
          onPress={(isChecked: boolean) => setIsAgreedToTC(isChecked)}
        />
        <CustomText
          text={t(
            'I agree to the Terms and Conditions":"I agree to the Terms and Conditions',
          )}
          variant={'h5'}
          weight={'regular'}
          color={colors.charcoalBlack}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          loading={loading}
          label={'Finish'}
          onPress={handleFinish}
          primary
          disabled={!isAgreedToTC}
        />
        <Spacer distance={'h5'} vertical />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: distances.h4,
  },
  textContainer: {
    width: '100%',
  },
  scrollViewContainer: {
    width: '100%',
    height: normalizeSize(400),
    position: 'relative',
    overflow: 'hidden',
    borderRadius: distances.h6,
    backgroundColor: colors.bluishWhiteLight,
  },
  scrollView: {
    flex: 1,
    padding: normalizeSize(25),
  },
  scrollViewContentContainer: {
    paddingBottom: normalizeSize(150),
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  checkboxContainer: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
});

export default TermsAndConditionsView;
