import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { LockProfile } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';

const OnboardingBackup = () => {
  useChangeAndroidNavBarColor();
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.headerText}>
          <CustomText
            text={'Why Backup?'}
            variant={'h1'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <LockProfile />
          </View>
          <CustomText
            text={'Your messages and data are stored only on your device'}
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <LockProfile />
          </View>
          <CustomText
            text={
              'This backup secures all your conversations, contacts, and attachments'
            }
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <LockProfile />
          </View>
          <CustomText
            text={"You'll receive a unique 12-word recovery phrase"}
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <LockProfile />
          </View>
          <CustomText
            text={
              'This phrase is the only way to restore your data if your device is lost or damaged'
            }
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button onPress={() => {}} label={'Ready to Backup'} primary />
      </View>
      <Spacer distance={'h2'} vertical />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  innerContainer: {
    flex: 1,
  },
  topText: {
    maxWidth: normalizeSize(250),
  },
  bottomText: {
    maxWidth: normalizeSize(300),
    alignItems: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    paddingHorizontal: normalizeSize(20),
    paddingTop: normalizeSize(25),
  },
  iconContainer: {
    marginRight: normalizeSize(10),
  },
  headerText: {
    alignItems: 'center',
  },
});

export default OnboardingBackup;
