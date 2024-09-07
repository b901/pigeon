import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Alert,
  Share,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation, RouteProp } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import RNFS from 'react-native-fs';
import * as DocumentPicker from 'expo-document-picker';
import { useRealm } from '@realm/react';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import CustomText from '~components/CustomText';
import ProgressBar from '~components/ProgressBar';
import BubbleTextInput from '~components/BubbleTextInput';
import {
  SetUpStackParamList,
  SetUpStackNavigationProp,
} from '~types/navigation';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { CopyIcon } from '~assets/svg/icons';
import { restoreUserData } from '~utils/backup';

type RestoreBackupProps = NativeStackScreenProps<
  SetUpStackParamList,
  SCREENS.RESTORE_BACKUP
>;
// WIP - may combine this component with Confirm Backup Phrase component
const RestoreBackup: React.FC<RestoreBackupProps> = () => {
  const navigation = useNavigation<SetUpStackNavigationProp>();
  useChangeAndroidNavBarColor();
  // const { mnemonicPhrase } = route.params;
  const { t } = useTranslation();
  const realm = useRealm();

  const [phraseWords, setPhraseWords] = useState(Array(12).fill(''));
  const [incorrectWords, setIncorrectWords] = useState(Array(12).fill(false));
  const [phraseErrorMessage, setPhraseErrorMessage] = useState('');
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [isBackupSelected, setBackupSelected] = useState(false);
  const [_, setBackupStatus] = useState('');
  const [selectedBackupFile, setSelectedBackupFile] = useState<string | null>(
    null,
  );

  const inputRefs = useRef(
    Array(12)
      .fill(null)
      .map(() => React.createRef<TextInput>()),
  );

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
    // setIsCreatingBackup(true);
    // setBackupProgress(0);
    // setBackupStatus('Preparing backup...');
    // try {
    //   const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    //   const backupFilename = `backup-${timestamp}.enc`;
    //   const backupPath = `${RNFS.CachesDirectoryPath}/${backupFilename}`;
    //   await backupUserData(realm, mnemonicPhrase, backupPath, progress => {
    //     setBackupProgress(progress);
    //     setBackupStatus('Creating backup...');
    //   });
    //   setBackupStatus('Backup created. Preparing to share...');
    //   const result = await Share.share({
    //     title: 'My App Backup',
    //     message: 'Here is your encrypted app data backup. Keep it safe!',
    //     url: `file://${backupPath}`,
    //   });
    //   if (result.action === Share.sharedAction) {
    //     setBackupStatus('Backup shared successfully.');
    //     setBackupSuccessful(true);
    //     Alert.alert(
    //       'Success',
    //       'Your backup has been created and shared successfully.',
    //     );
    //   } else if (result.action === Share.dismissedAction) {
    //     setBackupStatus('Backup sharing cancelled.');
    //     setBackupSuccessful(false);
    //     Alert.alert(
    //       'Cancelled',
    //       'Backup sharing was cancelled. Please ensure you save your backup securely.',
    //     );
    //   }
    //   await RNFS.unlink(backupPath);
    // } catch (error) {
    //   console.error('Backup creation or sharing failed:', error);
    //   setBackupSuccessful(false);
    //   setBackupStatus('Error occurred during backup.');
    //   Alert.alert(
    //     'Error',
    //     'An error occurred while creating or sharing the backup. Please try again.',
    //   );
    // } finally {
    //   setIsCreatingBackup(false);
    // }
  };

  const handleNavigation = () => {
    // if (isBackupSuccessful) {
    //     navigation.navigate(SCREENS.PROFILE);
    //   } else {
    //     handleCreateAndShareBackup();
    //   }
  };

  const handleSelectBackup = async () => {
    // Select a backup file
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*', // Allow all file types
        copyToCacheDirectory: true, // This ensures we can access the file later
      });

      if (result.type === 'success') {
        setSelectedBackupFile(result.name);
        setBackupSelected(true);
      } else {
        // User cancelled the picker
        console.log('User cancelled the picker');
      }
    } catch (err) {
      console.error('Error selecting backup file:', err);
      Alert.alert('Error', 'Failed to select backup file. Please try again.');
    }
  };

  const restoreBackup = async () => {
    if (!selectedBackupFile) {
      Alert.alert('Error', 'No backup file selected.');
      return;
    }

    setIsCreatingBackup(true);
    setBackupProgress(0);
    setBackupStatus('Preparing to restore backup...');

    try {
      const mnemonic = phraseWords.join(' ').trim();
      const backupPath = `${RNFS.CachesDirectoryPath}/${selectedBackupFile}`;
      const restorePath = realm.path;

      await restoreUserData(mnemonic, backupPath, restorePath);

      setBackupStatus('Backup restored successfully.');
      Alert.alert('Success', 'Your backup has been restored successfully.');
      // navigation.navigate(SCREENS.PROFILE);
      console.log('navigate to success screen');
    } catch (error) {
      console.error('Backup restoration failed:', error);
      setBackupStatus('Error occurred during restoration.');
      Alert.alert(
        'Error',
        'An error occurred while restoring the backup. Please check your recovery phrase and try again.',
      );
    } finally {
      setIsCreatingBackup(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.infoTextContainer}>
          <CustomText
            text={t('backup.restoreInstructions')}
            variant={'h6'}
            weight={'regular'}
            color={colors.darkGray}
            textAlign={'center'}
          />
        </View>
        <View style={styles.phraseContainer}>
          {phraseWords.map((word, index) => (
            <BubbleTextInput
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
          onPress={handleSelectBackup}
          label={
            isBackupSelected
              ? t('backup.startBackup')
              : t('backup.restoreSelectBackup')
          }
          ternary
          loading={isCreatingBackup}
        />
      </View>
      <Spacer distance={'h2'} vertical />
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
  infoTextContainer: {
    marginBottom: normalizeSize(20),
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
    marginBottom: normalizeSize(20),
    width: PHRASE_CONTAINER_WIDTH,
    padding: PHRASE_CONTAINER_PADDING,
    borderRadius: 12,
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

export default RestoreBackup;
