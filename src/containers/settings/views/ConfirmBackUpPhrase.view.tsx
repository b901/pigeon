import React, {
  useState,
  useMemo,
  useEffect,
  useRef,
  useCallback,
} from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation, RouteProp } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import * as FileSystem from 'expo-file-system';
import Share from 'react-native-share';
import { useRealm } from '@realm/react';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import CustomText from '~components/CustomText';
import BubbleTextInput from '~components/BubbleTextInput';
import { ProfileStackParamListStackNavigationProp } from '~types/navigation/profile';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { backupUserData } from '~utils/backup';
import { CopyIcon } from '~assets/svg/icons';
import { LargeBlueCheckmark } from '~assets/icons';

type ConfirmBackUpPhraseRouteProps = RouteProp<
  any,
  SCREENS.CONFIRM_BACKUP_PHRASE
>;

interface ConfirmBackUpPhraseRoutePropsViewProps {
  route: ConfirmBackUpPhraseRouteProps;
}

const ConfirmBackupPhrase: React.FC<ConfirmBackUpPhraseRoutePropsViewProps> = ({
  route,
}) => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<ProfileStackParamListStackNavigationProp>();
  const { mnemonicPhrase } = route.params as any;
  const { t } = useTranslation();
  const realm = useRealm();

  const [phraseWords, setPhraseWords] = useState(Array(12).fill(''));
  const [incorrectWords, setIncorrectWords] = useState(Array(12).fill(false));
  const [phraseErrorMessage, setPhraseErrorMessage] = useState('');
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [isBackupSuccessful, setBackupSuccessful] = useState(false);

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

  const handleWordChange = useCallback(
    (index: number, text: string) => {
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
    },
    [phraseWords],
  );

  const handleKeyPress = useCallback(
    (index: number, e: any) => {
      if (e.nativeEvent.key === ' ' && index < 11) {
        inputRefs.current[index + 1].current?.focus();
      } else if (
        e.nativeEvent.key === 'Backspace' &&
        phraseWords[index] === '' &&
        index > 0
      ) {
        inputRefs.current[index - 1].current?.focus();
      }
    },
    [phraseWords],
  );

  const handlePaste = useCallback(async () => {
    try {
      const clipboardContent = await Clipboard.getStringAsync();
      const pastedWords = clipboardContent.trim().split(/\s+/);

      const newPhraseWords = Array(12).fill('');
      for (let i = 0; i < Math.min(pastedWords.length, 12); i++) {
        newPhraseWords[i] = pastedWords[i];
      }

      setPhraseWords(newPhraseWords);

      const currentFocusedInput = inputRefs.current.find(
        ref => ref.current && ref.current.isFocused(),
      );

      if (currentFocusedInput) {
        currentFocusedInput.current?.blur();
      }
    } catch (error) {
      console.error('Failed to paste from clipboard:', error);
      Alert.alert('Error', 'Failed to paste from clipboard. Please try again.');
    }
  }, []);

  const handleCreateAndShareBackup = useCallback(async () => {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFilename = `backup-${timestamp}.enc`;
      const backupPath = `${FileSystem.cacheDirectory}${backupFilename}`;

      await backupUserData(realm, mnemonicPhrase, backupPath);

      const shareOptions = {
        title: 'Share your backup file',
        message: 'Here is your encrypted backup file.',
        url: `file://${backupPath}`,
        type: 'application/octet-stream',
      };

      const shareResponse = await Share.open(shareOptions);

      if (shareResponse.success) {
        setBackupSuccessful(true);
      } else {
        throw new Error('Share cancelled');
      }

      await FileSystem.deleteAsync(backupPath, { idempotent: true });
    } catch (error) {
      console.error('Backup creation or sharing failed:', error);
      setBackupSuccessful(false);
      Alert.alert(
        'Error',
        'An error occurred while creating or sharing the backup. Please try again.',
      );
    } finally {
      setIsCreatingBackup(false);
    }
  }, [realm, mnemonicPhrase]);

  const handleNavigation = useCallback(() => {
    if (isBackupSuccessful) {
      navigation.navigate(SCREENS.PROFILE);
    } else {
      setIsCreatingBackup(true);
      handleCreateAndShareBackup();
    }
  }, [isBackupSuccessful, navigation, handleCreateAndShareBackup]);

  const getOrdinal = useCallback((n: number): string => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }, []);

  useEffect(() => {
    if (mnemonicPhrase) {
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
    }
  }, [phraseWords, mnemonicPhrase, isPhraseCorrect, getOrdinal]);

  const mappedPhraseWords = useMemo(
    () =>
      phraseWords.map((word, index) => (
        <BubbleTextInput
          key={index}
          index={index}
          value={word}
          onChangeText={handleWordChange}
          onKeyPress={e => handleKeyPress(index, e)}
          inputRef={inputRefs.current[index]}
          isIncorrect={incorrectWords[index]}
        />
      )),
    [handleKeyPress, handleWordChange, incorrectWords, phraseWords],
  );

  const renderSuccess = useCallback(() => {
    if (isBackupSuccessful && !phraseErrorMessage && !isCreatingBackup) {
      return <LargeBlueCheckmark />;
    }
  }, [isBackupSuccessful, phraseErrorMessage, isCreatingBackup]);

  return (
    <View style={styles.container}>
      <View style={styles.phraseContainer}>
        <Spacer distance={'h6'} vertical />
        <CustomText
          text={t('backup.confirmInstructions')}
          variant={'h6'}
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
          customStyle={styles.instructionsText}
        />
        <Spacer distance={'h3'} vertical />
        {mappedPhraseWords}
        <Spacer distance={'h3'} vertical />
        <TouchableOpacity onPress={handlePaste}>
          <View style={styles.copyBtn}>
            <CustomText
              variant={'h6'}
              text={t('backup.pasteThePhrase')}
              weight={'medium'}
              color={colors.primaryBlue}
            />
            <Spacer distance={'h6'} />
            <CopyIcon width={24} height={24} fill={colors.primaryBlue} />
          </View>
        </TouchableOpacity>
      </View>
      {phraseErrorMessage && (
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
      {renderSuccess()}
      <View style={styles.buttonContainer}>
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
        <Spacer distance={'h4'} vertical />
      </View>
    </View>
  );
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHRASE_CONTAINER_PADDING = normalizeSize(10);
const PHRASE_CONTAINER_WIDTH = SCREEN_WIDTH * 0.9;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  instructionsText: {
    maxWidth: SCREEN_WIDTH * 0.8,
  },
  errorTextContainer: {
    paddingHorizontal: normalizeSize(20),
    marginTop: normalizeSize(10),
  },
  phraseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    width: PHRASE_CONTAINER_WIDTH,
    padding: PHRASE_CONTAINER_PADDING,
    borderRadius: 12,
  },
  copyBtn: {
    paddingHorizontal: normalizeSize(15),
    height: normalizeSize(40),
    borderRadius: normalizeSize(12),
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
});

export default ConfirmBackupPhrase;
