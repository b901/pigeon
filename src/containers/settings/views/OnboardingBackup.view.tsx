import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ProfileStackParamListStackNavigationProp } from '~types/navigation/profile';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import {
  LockIcon,
  ShieldCheckMarkIcon,
  NoteTextIcon,
  DevicesIcon,
} from '~assets/svg/icons';
import { MobileChatImage } from '~assets/svg/images';
import ArrowRightIcon from '~assets/svg/icons/arrow-right.svg';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import { calculateImageSize } from '~utils/calculateImageSize';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import CustomText from '~components/CustomText';

const OnboardingBackup = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<ProfileStackParamListStackNavigationProp>();
  const { t } = useTranslation();

  const handleNavigate = useCallback(() => {
    navigation.navigate(SCREENS.BACKUP_PHRASE);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View>
        <Spacer distance={'h6'} vertical />
        <View style={styles.imageContainer}>
          <MobileChatImage
            width={normalizeSize(calculateImageSize())}
            height={normalizeSize(calculateImageSize())}
          />
        </View>
        <Spacer distance={'h4'} vertical />
        <View style={styles.headerText}>
          <CustomText
            text={t('Why Backup?')}
            variant={'h1'}
            color={'black'}
            weight={'semiBold'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <DevicesIcon width={24} height={24} fill={colors.primaryBlue} />
          </View>
          <CustomText
            text={t('backup.bulletPoint1')}
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <LockIcon width={24} height={24} fill={colors.primaryBlue} />
          </View>
          <CustomText
            text={t('backup.bulletPoint2')}
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <NoteTextIcon width={24} height={24} fill={colors.primaryBlue} />
          </View>
          <CustomText
            text={t('backup.bulletPoint3')}
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        <View style={styles.row}>
          <View style={styles.iconContainer}>
            <ShieldCheckMarkIcon
              width={24}
              height={24}
              fill={colors.primaryBlue}
            />
          </View>
          <CustomText
            text={t('backup.bulletPoint4')}
            variant={'h5'}
            color={'black'}
            weight={'regular'}
          />
        </View>
      </View>
      <View>
        <Button
          rightIcon={
            <ArrowRightIcon width={24} height={24} fill={colors.white} />
          }
          onPress={handleNavigate}
          label={t('backup.letsStart')}
          ternary
        />
        <Spacer distance={'h4'} vertical />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '80%',
    paddingHorizontal: normalizeSize(20),
    paddingTop: normalizeSize(17.5),
  },
  iconContainer: {
    marginRight: normalizeSize(15),
  },
  headerText: {
    alignItems: 'center',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeSize(20),
  },
});

export default OnboardingBackup;
