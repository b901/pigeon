import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TextInput,
  Alert,
  Share,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, RouteProp } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import RNFS from 'react-native-fs';
import { useRealm } from '@realm/react';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import CustomText from '~components/CustomText';
import ProgressBar from '~components/ProgressBar';
import {
  ProfileStackParamList,
  ProfileStackParamListStackNavigationProp,
} from '~types/navigation/profile';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { backupUserData } from '~utils/backup';
import { CopyIcon } from '~assets/svg/icons';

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

const TextInputBubble: React.FC<{
  index: number;
  value: string;
  onChangeText: (index: number, text: string) => void;
  onKeyPress: (e: any) => void;
  inputRef: React.RefObject<TextInput>;
  isIncorrect: boolean;
}> = ({ index, value, onChangeText, onKeyPress, inputRef, isIncorrect }) => {
  const wordNumber = index + 1;

  return (
    <View
      style={[styles.bubbleContainer, isIncorrect && styles.incorrectBubble]}
      accessibilityLabel={`Mnemonic word ${wordNumber}`}>
      <View style={styles.innerBubbleLabel}>
        <CustomText
          text={`${wordNumber}.`}
          variant={'h5.5'}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
      <View style={styles.innerBubbleContent}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          value={value}
          onChangeText={text => onChangeText(index, text)}
          onKeyPress={onKeyPress}
          autoCapitalize="none"
          autoCorrect={false}
          textAlign="center"
        />
      </View>
    </View>
  );
};

type ConfirmBackUpPhraseRouteProps = RouteProp<
  ProfileStackParamList,
  SCREENS.CONFIRM_BACKUP_PHRASE
>;

interface ConfirmBackUpPhraseRoutePropsViewProps {
  route: ConfirmBackUpPhraseRouteProps;
}

const ConfirmBackupPhrase: React.FC<ConfirmBackUpPhraseRoutePropsViewProps> = ({
  route,
}) => {
  const navigation = useNavigation<ProfileStackParamListStackNavigationProp>();
  useChangeAndroidNavBarColor();
  const { mnemonicPhrase } = route.params;
  const { t } = useTranslation();
  const realm = useRealm();

  const [phraseWords, setPhraseWords] = useState(Array(12).fill(''));
  const [incorrectWords, setIncorrectWords] = useState(Array(12).fill(false));
  const [phraseErrorMessage, setPhraseErrorMessage] = useState('');
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [isBackupSuccessful, setBackupSuccessful] = useState(false);
  const [_, setBackupStatus] = useState('');

  const inputRefs = useRef(
    Array(12)
      .fill(null)
      .map(() => React.createRef<TextInput>()),
  );

  const isPhraseCorrect = useMemo(() => {
    return (
      phraseWords.join(' ').trim().toLowerCase() ===
      mnemonicPhrase.trim().toLowerCase()
    );
  }, [phraseWords, mnemonicPhrase]);

  const handleWordChange = (index: number, text: string) => {
    const newPhraseWords = [...phraseWords];

    if (text.includes(' ')) {
      const pastedWords = text.trim().split(/\s+/);
      for (let i = 0; i < pastedWords.length && index + i < 12; i++) {
        newPhraseWords[index + i] = pastedWords[i];
      }

      const nextEmptyIndex = newPhraseWords.findIndex(
        (word, idx) => idx > index && word === '',
      );
      const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : 11;
      setTimeout(() => inputRefs.current[focusIndex].current?.focus(), 0);
    } else {
      newPhraseWords[index] = text;
    }

    setPhraseWords(newPhraseWords);
  };

  const handleKeyPress = (index: number, e: any) => {
    if (e.nativeEvent.key === ' ' && index < 11) {
      inputRefs.current[index + 1].current?.focus();
    } else if (
      e.nativeEvent.key === 'Backspace' &&
      phraseWords[index] === '' &&
      index > 0
    ) {
      inputRefs.current[index - 1].current?.focus();
    }
  };

  const handlePaste = async () => {
    try {
      const clipboardContent = await Clipboard.getStringAsync();
      const pastedWords = clipboardContent.trim().split(/\s+/);

      const newPhraseWords = Array(12).fill('');
      for (let i = 0; i < Math.min(pastedWords.length, 12); i++) {
        newPhraseWords[i] = pastedWords[i];
      }

      setPhraseWords(newPhraseWords);

      const lastFilledIndex = newPhraseWords.lastIndexOf(
        newPhraseWords.find(Boolean),
      );
      const focusIndex = lastFilledIndex !== -1 ? lastFilledIndex : 11;
      setTimeout(() => inputRefs.current[focusIndex].current?.focus(), 0);
    } catch (error) {
      console.error('Failed to paste from clipboard:', error);
      Alert.alert('Error', 'Failed to paste from clipboard. Please try again.');
    }
  };

  const handleCreateAndShareBackup = async () => {
    setIsCreatingBackup(true);
    setBackupProgress(0);
    setBackupStatus('Preparing backup...');

    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFilename = `backup-${timestamp}.enc`;
      const backupPath = `${RNFS.CachesDirectoryPath}/${backupFilename}`;

      await backupUserData(realm, mnemonicPhrase, backupPath, progress => {
        setBackupProgress(progress);
        setBackupStatus('Creating backup...');
      });

      setBackupStatus('Backup created. Preparing to share...');

      const result = await Share.share({
        title: 'My App Backup',
        message: 'Here is your encrypted app data backup. Keep it safe!',
        url: `file://${backupPath}`,
      });

      if (result.action === Share.sharedAction) {
        setBackupStatus('Backup shared successfully.');
        setBackupSuccessful(true);
        Alert.alert(
          'Success',
          'Your backup has been created and shared successfully.',
        );
      } else if (result.action === Share.dismissedAction) {
        setBackupStatus('Backup sharing cancelled.');
        setBackupSuccessful(false);
        Alert.alert(
          'Cancelled',
          'Backup sharing was cancelled. Please ensure you save your backup securely.',
        );
      }

      await RNFS.unlink(backupPath);
    } catch (error) {
      console.error('Backup creation or sharing failed:', error);
      setBackupSuccessful(false);
      setBackupStatus('Error occurred during backup.');
      Alert.alert(
        'Error',
        'An error occurred while creating or sharing the backup. Please try again.',
      );
    } finally {
      setIsCreatingBackup(false);
    }
  };

  const handleNavigation = () => {
    if (isBackupSuccessful) {
      navigation.navigate(SCREENS.PROFILE);
    } else {
      handleCreateAndShareBackup();
    }
  };

  const getOrdinal = (n: number): string => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  useEffect(() => {
    const enteredPhrase = phraseWords.join(' ').trim().toLowerCase();
    const correctWords = mnemonicPhrase.trim().toLowerCase().split(' ');
    const newIncorrectWords = Array(12).fill(false);

    if (enteredPhrase.length > 0) {
      const enteredWords = enteredPhrase.split(' ');

      for (let i = 0; i < enteredWords.length; i++) {
        if (enteredWords[i] !== correctWords[i]) {
          newIncorrectWords[i] = true;
          setPhraseErrorMessage(
            `The ${getOrdinal(
              i + 1,
            )} word doesn't match. Double-check and try again.`,
          );
        }
      }

      if (enteredWords.length < correctWords.length) {
        setPhraseErrorMessage('');
      } else if (enteredWords.length > correctWords.length) {
        setPhraseErrorMessage(
          `It looks like you've entered too many words. Your phrase should have ${correctWords.length} words.`,
        );
      } else if (isPhraseCorrect) {
        setPhraseErrorMessage('');
      }
    } else {
      setPhraseErrorMessage('');
    }

    setIncorrectWords(newIncorrectWords);
  }, [phraseWords, mnemonicPhrase, isPhraseCorrect]);

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.infoTextContainer}>
          <CustomText
            text={t('backup.confirmInstructions')}
            variant={'h6'}
            weight={'regular'}
            color={colors.darkGray}
            textAlign={'center'}
          />
        </View>
        <View style={styles.phraseContainer}>
          {phraseWords.map((word, index) => (
            <TextInputBubble
              key={index}
              index={index}
              value={word}
              onChangeText={handleWordChange}
              onKeyPress={e => handleKeyPress(index, e)}
              inputRef={inputRefs.current[index]}
              isIncorrect={incorrectWords[index]}
            />
          ))}
        </View>
        <TouchableOpacity onPress={() => handlePaste()}>
          <View style={styles.copyBtn}>
            <CustomText
              variant={'h6'}
              text={t('backup.pasteThePhrase')}
              weight={'medium'}
              color={colors.primaryBlue}
            />
            <View style={styles.iconContainer}>
              <CopyIcon width={24} height={24} fill={colors.primaryBlue} />
            </View>
          </View>
        </TouchableOpacity>
        {phraseErrorMessage !== '' && (
          <View style={styles.errorTextContainer}>
            <CustomText
              text={phraseErrorMessage}
              variant={'h6'}
              weight={'regular'}
              color={colors.red}
              textAlign={'center'}
            />
          </View>
        )}
      </View>
      <View style={styles.buttonContainer}>
        {backupProgress !== 0 && (
          <View style={styles.backupProgressContainer}>
            <ProgressBar progress={backupProgress} />
          </View>
        )}
        <Button
          onPress={handleNavigation}
          label={
            isBackupSuccessful
              ? t('backup.returnToProfile')
              : t('backup.createBackup')
          }
          ternary
          disabled={!isPhraseCorrect}
          loading={isCreatingBackup}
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
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: normalizeSize(20),
  },
  buttonContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    width: '100%',
  },
  phraseTextInputContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeSize(20),
    padding: normalizeSize(20),
    backgroundColor: colors.bluishWhiteLight,
    width: PHRASE_CONTAINER_WIDTH,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  infoTextContainer: {
    marginBottom: normalizeSize(20),
  },
  errorTextContainer: {
    paddingHorizontal: normalizeSize(20),
    marginTop: normalizeSize(10),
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
    textAlign: 'center',
    flex: 0.8,
  },
  innerBubbleLabel: {
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 0.2,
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
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: 0,
    fontSize: normalizeSize(15),
    color: colors.shadowBlue,
    fontWeight: 'medium',
  },
  incorrectBubble: {
    backgroundColor: '#FFEEEE',
    borderColor: colors.red,
  },
  iconContainer: {
    marginLeft: normalizeSize(15),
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
  backupProgressContainer: {
    width: '100%',
    paddingHorizontal: normalizeSize(50),
    marginBottom: normalizeSize(20),
  },
});

export default ConfirmBackupPhrase;
