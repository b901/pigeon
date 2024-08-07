import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  TextInput,
  Alert,
  Share,
} from 'react-native';
import { useNavigation, RouteProp } from '@react-navigation/native';
import RNFS from 'react-native-fs';
import { useRealm } from '@realm/react';
import { GroupChatImage } from '~assets/svg/images';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import normalizeSize from '~utils/normalizeSize';
import { calculateImageSize } from '~utils/calculateImageSize';
import Spacer from '~components/Spacer';
import Button from '~components/Button';
import CustomText from '~components/CustomText';
import ProgressBar from '~components/ProgressBar';
import { ProfileStackParamList } from '~types/navigation/profile';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { backupUserData } from '~utils/backup';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const PHRASE_CONTAINER_WIDTH = SCREEN_WIDTH * 0.9;

type ConfirmBackupPhraseRouteProps = RouteProp<
  ProfileStackParamList,
  SCREENS.CONFIRM_BACKUP_PHRASE
>;

interface ConfirmBackUpPhraseViewProps {
  route: ConfirmBackupPhraseRouteProps;
}

const ConfirmBackupPhrase: React.FC<ConfirmBackUpPhraseViewProps> = ({
  route,
}) => {
  useChangeAndroidNavBarColor();
  const { mnemonicPhrase } = route.params;
  const { t } = useTranslation();
  //   const navigation = useNavigation();
  const realm = useRealm();

  const [enteredPhrase, setEnteredPhrase] = useState('');
  const [phraseErrorMessage, setPhraseErrorMessage] = useState('');
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);
  const [backupProgress, setBackupProgress] = useState(0);
  const [showProgressBar, setShowProgressBar] = useState(false);

  const isPhraseCorrect = useMemo(() => {
    return (
      enteredPhrase.trim().toLowerCase() === mnemonicPhrase.trim().toLowerCase()
    );
  }, [enteredPhrase, mnemonicPhrase]);

  const handleCreateAndShareBackup = async () => {
    setIsCreatingBackup(true);
    setBackupProgress(0);

    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupFilename = `backup-${timestamp}.enc`;
      const backupPath = `${RNFS.CachesDirectoryPath}/${backupFilename}`;
      await backupUserData(realm, mnemonicPhrase, backupPath, progress => {
        setBackupProgress(progress);
      });

      const result = await Share.share({
        title: 'My App Backup',
        message: 'Here is your encrypted app data backup. Keep it safe!',
        url: `file://${backupPath}`,
      });

      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          console.log('Shared with activity type:', result.activityType);
        } else {
          console.log('Shared');
        }
        Alert.alert(
          'Success',
          'Your backup has been created and shared successfully.',
        );
        // navigation.navigate(SCREENS.NEXT_SCREEN);
      } else if (result.action === Share.dismissedAction) {
        console.log('Share dismissed');
        Alert.alert(
          'Cancelled',
          'Backup sharing was cancelled. Please ensure you save your backup securely.',
        );
      }

      await RNFS.unlink(backupPath);
    } catch (error) {
      console.error('Backup creation or sharing failed:', error);
      Alert.alert(
        'Error',
        'An error occurred while creating or sharing the backup. Please try again.',
      );
    } finally {
      setIsCreatingBackup(false);
      setBackupProgress(0);
    }
  };

  const getOrdinal = (n: number): string => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  useEffect(() => {
    if (enteredPhrase.length > 0) {
      const enteredWords = enteredPhrase.trim().toLowerCase().split(' ');
      const correctWords = mnemonicPhrase.trim().toLowerCase().split(' ');

      for (let i = 0; i < enteredWords.length; i++) {
        if (enteredWords[i] !== correctWords[i]) {
          setShowProgressBar(false);
          setPhraseErrorMessage(
            `The ${getOrdinal(
              i + 1,
            )} word doesn't match. Double-check and try again.`,
          );
          return;
        }
      }

      if (enteredWords.length < correctWords.length) {
        setPhraseErrorMessage('');
      } else if (enteredWords.length > correctWords.length) {
        setShowProgressBar(false);
        setPhraseErrorMessage(
          `It looks like you've entered too many words. Your phrase should have ${correctWords.length} words.`,
        );
      } else {
        setShowProgressBar(true);
        setPhraseErrorMessage('');
      }
    } else {
      setPhraseErrorMessage('');
    }
  }, [enteredPhrase, mnemonicPhrase]);

  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <View style={styles.imageContainer}>
          <GroupChatImage
            width={normalizeSize(calculateImageSize())}
            height={normalizeSize(calculateImageSize())}
          />
        </View>
        <View style={styles.infoTextContainer}>
          <CustomText
            text={t('backup.confirmInstructions')}
            variant={'h6'}
            weight={'regular'}
            color={colors.darkGray}
            textAlign={'center'}
          />
        </View>
        <TextInput
          style={styles.phraseTextInputContainer}
          multiline
          placeholder={t('backup.enterPhrasePlaceholder')}
          value={enteredPhrase}
          onChangeText={setEnteredPhrase}
          autoCapitalize="none"
          autoCorrect={false}
        />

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
        {showProgressBar && <ProgressBar progress={backupProgress} />}
        <Button
          onPress={handleCreateAndShareBackup}
          label={t('backup.createBackup')}
          primary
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
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeSize(20),
  },
  errorTextContainer: {
    paddingHorizontal: normalizeSize(20),
  },
});

export default ConfirmBackupPhrase;
