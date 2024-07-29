import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import Spacer from '~components/Spacer';
import CustomText from '~components/CustomText';
import Button from '~components/Button';
import CustomCheckBox from '~components/CustomCheckBox';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useAuth } from '~providers/AuthProvider';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import { distances } from '~constants/distances';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { setData } from '~utils/asyncStorage';
import { useNavigation } from '@react-navigation/native';
import {
  SetUpStackParamList,
  SetUpStackNavigationProp,
} from '~types/navigation';
import SCREENS from '~constants/screens';

const TERMS_AND_CONDITIONS =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras vulputate massa sit amet interdum placerat. Maecenas pharetra orci enim, ut vestibulum ante finibus ac. Suspendisse commodo urna nibh, ac vulputate tellus tincidunt vel. Donec mattis elit vitae urna iaculis, nec malesuada sapien rhoncus. Aliquam orci mauris, congue et odio quis, rutrum tristique urna. Aliquam placerat sapien leo, nec faucibus ipsum pulvinar vel. Nunc sollicitudin nisi in semper posuere.\n' +
  'Aenean placerat a orci pharetra placerat. Integer fermentum tincidunt elit, sed tristique sem fermentum vel. Aenean vestibulum mattis rutrum. Nulla aliquam scelerisque nunc quis facilisis. Nulla convallis vestibulum tortor. Vestibulum blandit nec turpis ut congue. Donec sit amet volutpat dui. Nam nec dui justo. Etiam quis cursus lacus, a placerat nibh. Duis volutpat sollicitudin metus eget consectetur. Nunc eget tempor arcu. Morbi ligula augue, vestibulum sed turpis ut, hendrerit viverra massa. In congue, ligula vel tincidunt tempor, nulla lacus consequat tellus, in cursus diam mi a nulla. Mauris faucibus at mi id vulputate. Vivamus venenatis nisl et metus convallis maximus. Integer commodo placerat tincidunt. Mauris nisi magna, blandit sed ligula vel, sodales vestibulum mi. Donec sagittis cursus nisi, id porttitor mi ultrices ac. Nulla quis orci nisl. Donec sollicitudin eros mauris, at pellentesque lectus sollicitudin ac. Proin';

type TermsAndConditionsRouteProps = RouteProp<
  SetUpStackParamList,
  SCREENS.TERMS_AND_CONDITIONS
>;

interface TermsAndConditionsViewProps {
  route: TermsAndConditionsRouteProps;
}
const TermsAndConditionsView: React.FC<TermsAndConditionsViewProps> = ({
  route,
}) => {
  const navigation = useNavigation<SetUpStackNavigationProp>();
  const { pin, biometricsEnabled, displayName, avatar } = route.params;
  const [loading, setLoading] = useState(false);
  const { setUp } = useAuth();
  const [isAgreedToTC, setIsAgreedToTC] = useState(false);

  const { t } = useTranslation();

  const handleFinish = async () => {
    setLoading(true);
    await setData(ASYNC_STORAGE_KEYS.BIOMETRICS_ENABLED, biometricsEnabled);
    await setData(ASYNC_STORAGE_KEYS.PROFILE, {
      displayName,
      avatar,
    });
    await setUp(pin);
    setLoading(false);
  };

  useEffect(() => {
    const beforeRemoveListener = navigation.addListener('beforeRemove', e => {
      // Prevents going back by clicking back on Android.
      e.preventDefault();
    });

    return () => beforeRemoveListener();
  }, [navigation]);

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
        </View>
      </View>
      <View style={styles.checkboxContainer}>
        <CustomCheckBox
          onPress={(isChecked: boolean) => setIsAgreedToTC(isChecked)}
        />
        <CustomText
          text={t('termsAndConditionsScreen.termsAndConditions')}
          variant={'h5'}
          weight={'regular'}
          color={colors.charcoalBlack}
          customStyle={styles.agreementText}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          loading={loading}
          label={t('termsAndConditionsScreen.finish')}
          onPress={handleFinish}
          primary
          disabled={!isAgreedToTC}
        />
        <Spacer distance={'h4'} vertical />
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
  checkboxContainer: {
    width: '100%',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  agreementText: {
    marginTop: 3,
  },
});

export default TermsAndConditionsView;
