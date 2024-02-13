import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Button from '~components/Button';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useProfile } from '~providers/ProfileProvider';
import { useNavigation } from '@react-navigation/native';
import AvatarsGroup from '~components/AvatarsGroup';
import SCREENS from '~constants/screens';
import { useTranslation } from '~providers/LanguageSwitchProvider';

const ConnectionEstablished = ({ route }: { route: any }) => {
  useChangeAndroidNavBarColor(colors.paleBlue);
  const { profile: myProfile } = useProfile();
  const navigation = useNavigation<any>();
    const { t } = useTranslation();

  // TODO: Implementiraj reagovanje kada je qr kod invalidan.
  const connectionProfileOrErrorObject = route?.params;

  const handleMaybeLater = () => {
    navigation.navigate(SCREENS.HOME);
  };

  return (
    <View style={styles.container}>
      <CustomText
        variant={'h4'}
        text={t('Congrats!')}
        weight={'regular'}
        color={colors.lightBlueGray}
        textAlign={'center'}
        customStyle={styles.sendingConnectionText}
      />
      <AvatarsGroup
        profile1={myProfile}
        profile2={connectionProfileOrErrorObject}
        variant={'h0'}
      />
      <CustomText
        variant={'h1.5'}
        text={`t('You are now connected with') ${connectionProfileOrErrorObject.displayName}`}
        weight={'medium'}
        color={colors.black}
        textAlign={'center'}
        customStyle={styles.infoText}
      />
      <View style={styles.buttonsContainer}>
        <Button
          label={t('Start chatting')}
          onPress={() => {}}
          primary
          style={styles.button}
        />
        <Button
          label={t('Maybe later')}
          onPress={handleMaybeLater}
          secondary
          style={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendingConnectionText: {
    marginBottom: normalizeSize(17),
  },
  infoText: {
    marginBottom: normalizeSize(145),
    marginTop: normalizeSize(17),
    paddingHorizontal: normalizeSize(45),
  },
  button: {
    width: normalizeSize(145),
  },
  buttonsContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeSize(37),
  },
});

export default ConnectionEstablished;
