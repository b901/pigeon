import React, { useMemo } from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useNavigation } from '@react-navigation/native';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { ArrowRightIcon, CopyIcon, WarningIcon } from '~assets/svg/icons';
import { ProfileStackParamListStackNavigationProp } from '~types/navigation/profile';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import { generateMnemonic } from '~utils/cryptographyHelpers';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import CustomText from '~components/CustomText';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BUBBLE_MARGIN = normalizeSize(5);
const PHRASE_CONTAINER_PADDING = normalizeSize(10);
const PHRASE_CONTAINER_WIDTH = SCREEN_WIDTH * 0.9;
const BUBBLES_PER_ROW = 2;
const BUBBLE_WIDTH =
  (PHRASE_CONTAINER_WIDTH -
    PHRASE_CONTAINER_PADDING * 2 -
    BUBBLE_MARGIN * 2 * BUBBLES_PER_ROW) /
  BUBBLES_PER_ROW;

const Bubble: React.FC<{ word: string; index: number }> = ({ word, index }) => {
  const wordNumber = index + 1;
  return (
    <View
      style={styles.bubbleContainer}
      accessibilityLabel={`Mnemonic word ${wordNumber}: ${word}`}>
      <View style={styles.innerBubbleLabel}>
        <CustomText
          variant={'h5.5'}
          text={`${wordNumber}.`}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
      <View style={styles.innerBubbleContent}>
        <CustomText
          variant={'h5.5'}
          text={word}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
    </View>
  );
};

const BackupPhrase = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<ProfileStackParamListStackNavigationProp>();
  const { t } = useTranslation();
  const mnemonicPhrase = useMemo(() => generateMnemonic(), []);

  const handleCopy = async (path: string) => {
    await Clipboard.setStringAsync(path);
  };

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.phraseContainer}>
          {mnemonicPhrase.split(' ').map((word: string, index: number) => (
            <Bubble key={`${index}-bubble`} word={word} index={index} />
          ))}
        </View>
        <TouchableOpacity onPress={() => handleCopy(mnemonicPhrase)}>
          <View style={styles.copyBtn}>
            <CustomText
              variant={'h6'}
              text={t('backup.copyThePhrase')}
              weight={'medium'}
              color={colors.primaryBlue}
            />
            <View style={styles.iconContainer}>
              <CopyIcon width={24} height={24} fill={colors.primaryBlue} />
            </View>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.buttonContainer}>
        <View style={styles.bottomText}>
          <WarningIcon fill={colors.pigeonBlue} />
          <Spacer distance={'h6'} vertical />
          <CustomText
            variant={'h6'}
            text={t('backup.backupWarning')}
            weight={'regular'}
            color={colors.darkGray}
            textAlign={'center'}
          />
        </View>
        <Button
          rightIcon={
            <ArrowRightIcon width={24} height={24} fill={colors.white} />
          }
          onPress={() =>
            navigation.navigate(SCREENS.CONFIRM_BACKUP_PHRASE, {
              mnemonicPhrase,
            })
          }
          label={t('backup.next')}
          ternary
        />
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
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
  },
  phraseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeSize(20),
    width: PHRASE_CONTAINER_WIDTH,
    padding: PHRASE_CONTAINER_PADDING,
    borderRadius: 12,
  },
  bubbleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: BUBBLE_WIDTH,
    height: normalizeSize(40),
    backgroundColor: colors.bluishWhiteLight,
    borderRadius: 12,
    paddingVertical: normalizeSize(7.5),
    paddingHorizontal: normalizeSize(15),
    margin: BUBBLE_MARGIN,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
  },
  innerBubbleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.8,
  },
  innerBubbleLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.2,
  },
  copyBtn: {
    width: normalizeSize(200),
    height: normalizeSize(40),
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginLeft: normalizeSize(15),
  },
  bottomText: {
    maxWidth: normalizeSize(300),
    alignItems: 'center',
    marginBottom: normalizeSize(17.5),
  },
});

export default BackupPhrase;
