import React, { useMemo } from 'react';
import { View, StyleSheet, Text, Dimensions } from 'react-native';
import ArrowRightIcon from '~assets/svg/icons/arrow-right.svg';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { generateMnemonic } from '~utils/cryptographyHelpers';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const BUBBLE_MARGIN = normalizeSize(5);
const BUBBLE_PADDING = normalizeSize(7.5);
const PHRASE_CONTAINER_PADDING = normalizeSize(10);
const PHRASE_CONTAINER_WIDTH = SCREEN_WIDTH * 0.9;
const BUBBLES_PER_ROW = 3;
const BUBBLE_WIDTH =
  (PHRASE_CONTAINER_WIDTH -
    PHRASE_CONTAINER_PADDING * 2 -
    BUBBLE_MARGIN * 2 * BUBBLES_PER_ROW) /
  BUBBLES_PER_ROW;

const Bubble: React.FC<{ word: string; index: number }> = ({ word, index }) => {
  return (
    <View
      style={styles.bubbleContainer}
      accessibilityLabel={`Mnemonic word ${index + 1}: ${word}`}>
      <Text style={styles.bubbleText}>{word}</Text>
    </View>
  );
};

const BackupPhrase = () => {
  useChangeAndroidNavBarColor();
  const { t } = useTranslation();
  const mnemonicPhrase = useMemo(() => generateMnemonic(), []);

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.phraseContainer}>
          {mnemonicPhrase.split(' ').map((word: string, index: number) => (
            <Bubble key={`${index}-bubble`} word={word} index={index} />
          ))}
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          rightIcon={
            <ArrowRightIcon width={24} height={24} fill={colors.white} />
          }
          onPress={() => {}}
          label={t('backup.next')}
          primary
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
    backgroundColor: colors.bluishWhiteLight,
    width: PHRASE_CONTAINER_WIDTH,
    padding: PHRASE_CONTAINER_PADDING,
    borderRadius: 24,
  },
  bubbleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: BUBBLE_WIDTH,
    backgroundColor: colors.bluishWhiteDark,
    borderRadius: 12,
    padding: BUBBLE_PADDING,
    margin: BUBBLE_MARGIN,
  },
  bubbleText: {
    color: colors.pigeonBlue,
    textAlign: 'center',
  },
});

export default BackupPhrase;
