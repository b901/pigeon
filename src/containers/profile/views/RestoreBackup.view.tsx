import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';
import * as DocumentPicker from 'expo-document-picker';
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
import { BackupFile } from './RestoreBack.type';
import { ShieldPlusIcon, CloseIcon } from '~assets/svg/icons';

function formatDate(dateString: string): string {
  const [datePart, timePart] = dateString.split('T');
  const [year, month, day] = datePart.split('-');
  const [hours, minutes, seconds] = timePart.split('-');

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hours),
    Number(minutes),
    Number(seconds.split('.')[0]),
  );

  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const monthName = months[date.getMonth()];
  const formattedDay = date.getDate();
  const formattedYear = date.getFullYear();
  // TODO: Possibly add time from the timestamp for user's timezone
  // const formattedHours = date.getHours() % 12 || 12;
  // const formattedMinutes = date.getMinutes().toString().padStart(2, '0');
  // const ampm = date.getHours() >= 12 ? 'PM' : 'AM';

  return `${monthName} ${formattedDay}, ${formattedYear}`;
}

type RestoreBackupProps = NativeStackScreenProps<
  SetUpStackParamList,
  SCREENS.RESTORE_BACKUP
> & {
  onBackupRestored: () => void;
  setRealmPath: (path: string) => void;
};

const RestoreBackup: React.FC<RestoreBackupProps> = ({
  onBackupRestored,
  setRealmPath,
}) => {
  const navigation = useNavigation<SetUpStackNavigationProp>();
  useChangeAndroidNavBarColor();
  const { t } = useTranslation();

  const [phraseWords, setPhraseWords] = useState(Array(12).fill(''));
  const [phraseErrorMessage] = useState('');
  const [isRestoringBackup, setIsRestoringBackup] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [isBackupSelected, setBackupSelected] = useState(false);
  const [selectedBackupFile, setSelectedBackupFile] =
    useState<BackupFile | null>(null);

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

  const handleSelectBackup = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        const file = result.assets[0] as BackupFile;
        setSelectedBackupFile(file);
        setBackupSelected(true);
      } else {
        console.warn('User cancelled the picker');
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

    const mnemonic = phraseWords.join(' ').trim();
    if (mnemonic.split(' ').length !== 12) {
      Alert.alert(
        'Error',
        'Please enter all 12 words of your recovery phrase.',
      );
      return;
    }

    setIsRestoringBackup(true);
    setBackupProgress(0);

    try {
      const backupPath = selectedBackupFile.uri;
      await restoreUserData(mnemonic, backupPath, setRealmPath);

      Alert.alert('Success', 'Your backup has been restored successfully.');
      onBackupRestored();
      navigation.navigate(SCREENS.WELCOME, { isRestoreFlow: false });
    } catch (error) {
      console.error('Backup restoration failed:', error);
      let errorMessage = 'An error occurred while restoring the backup.';
      if (error instanceof Error) {
        errorMessage += ' ' + error.message;
      }
      Alert.alert(
        'Error',
        errorMessage + ' Please check your recovery phrase and try again.',
      );
    } finally {
      setIsRestoringBackup(false);
      setBackupProgress(1);
    }
  };

  const renderSelectedBackup = () => {
    if (!selectedBackupFile) {
      return null;
    }

    const filenameMatch = selectedBackupFile.name.match(/backup-(.+)\.enc/);
    if (filenameMatch && filenameMatch[1]) {
      const timestamp = filenameMatch[1];
      const formattedDate = formatDate(timestamp);

      return (
        <View style={styles.selectedBackupContainer}>
          <View style={styles.fileIcon}>
            <ShieldPlusIcon width={24} height={24} fill={colors.white} />
          </View>
          <View style={styles.fileInfoContainer}>
            <CustomText
              text={`Backup from ${formattedDate}`}
              variant="h6"
              weight="medium"
              color={colors.white}
              numberOfLines={1}
              ellipsizeMode="middle"
            />
            <CustomText
              text={`${(selectedBackupFile.size / 1024).toFixed(2)} KB`}
              variant="h6"
              weight="regular"
              color={colors.midGray}
            />
          </View>
          <TouchableOpacity onPress={() => handleClearBackup()}>
            <CloseIcon width={24} height={24} fill={colors.white} />
          </TouchableOpacity>
        </View>
      );
    }
  };

  const handleClearBackup = () => {
    setSelectedBackupFile(null);
    setBackupSelected(false);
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
        {renderSelectedBackup()}
        {backupProgress !== 0 && (
          <View style={styles.backupProgressContainer}>
            <ProgressBar progress={backupProgress} />
          </View>
        )}
        <Button
          onPress={isBackupSelected ? restoreBackup : handleSelectBackup}
          label={
            isBackupSelected
              ? t('backup.startRestore')
              : t('backup.restoreSelectBackup')
          }
          ternary
          loading={isRestoringBackup}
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
    paddingHorizontal: normalizeSize(20),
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
  selectedBackupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryBlue,
    borderRadius: 8,
    paddingHorizontal: normalizeSize(10),
    paddingVertical: normalizeSize(15),
    marginBottom: normalizeSize(20),
    width: '90%',
  },
  fileIcon: {
    width: normalizeSize(30),
    height: normalizeSize(30),
    marginRight: normalizeSize(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  fileInfoContainer: {
    flex: 1,
  },
});

export default RestoreBackup;
