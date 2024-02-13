import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ListItem from '~components/ListItem';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import SCREENS from '~constants/screens';
import CustomText from '~components/CustomText';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';
import ReusableSwitch from '~components/Switch';
import { useTranslation } from '~providers/LanguageSwitchProvider';

interface IItem {
  text: string;
  date: string;
}

const LIST_ITEMS = [
  {
    text: 'Backup 01',
    date: '28.5.2023 / 14:22 PM',
  },
  {
    text: 'Backup 02',
    date: '28.5.2023 / 14:22 PM',
  },
];

const PrivacyView = () => {
  //  useChangeAndroidNavBarColor();
  //  const navigation = useNavigation<any>();
 const [switchValues, setSwitchValues] = useState<{ [key: string]: boolean }>({
    switch1: false,
    switch2: false,
    switch3: false,
    switch4: false,
  });
  const { t } = useTranslation();

  const handleSwitchChange = (value: boolean, key: string) => {
    setSwitchValues(prevValues => ({
      ...prevValues,
      [key]: value,
    }));
  };

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <View style={styles.textContainer}>
          <CustomText
            text={t('Screen security')}
            variant={'h4'}
            color={colors.black}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('Lock session')}
              variant={'h4'}
              color={colors.black}
              weight={'semiBold'}
            />
          </View>
          <View style={styles.switchSection}>
            <ReusableSwitch
              value={switchValues.switch1}
              onValueChange={value => handleSwitchChange(value, 'switch1')}
              label={t(
                'Require fingerprint, PIN, pattern or password to unlock session',
              )}
              switchKey="switch1"
            />
          </View>
          <View style={styles.border}></View>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('Screen Security')}
              variant={'h4'}
              color={colors.black}
              weight={'semiBold'}
            />
          </View>
          <View style={styles.switchSection}>
            <ReusableSwitch
              value={switchValues.switch2}
              onValueChange={value => handleSwitchChange(value, 'switch2')}
              switchKey="switch2"
              label={t(
                'Block screenshots in the recents lists and inside the app',
              )}
            />
          </View>
        </View>

        <View style={styles.textContainer}>
          <CustomText
            text={t('Read Receipts')}
            variant={'h4'}
            color={colors.black}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('Read Receipts')}
              variant={'h4'}
              color={colors.black}
              weight={'semiBold'}
            />
          </View>
          <View style={styles.switchSection}>
            <ReusableSwitch
              value={switchValues.switch4}
              onValueChange={value => handleSwitchChange(value, 'switch4')}
              switchKey="switch4"
              label={t('Send read receipts in one-to-one chats.')}
            />
          </View>
        </View>
        <View style={styles.textContainer}>
          <CustomText
            text={t('Typing Indicatiors')}
            variant={'h4'}
            color={colors.black}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('Typing Indicatiors')}
              variant={'h4'}
              color={colors.black}
              weight={'semiBold'}
            />
          </View>
          <View style={styles.switchSection}>
            <ReusableSwitch
              value={switchValues.switch3}
              onValueChange={value => handleSwitchChange(value, 'switch3')}
              switchKey="switch3"
              label={t('See and share typing indicatiors in one-to-one chats')}
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 30,
    paddingBottom: 60,
  },
  boxTextContainer: {
    paddingTop: 13,
    paddingBottom: 9,
  },
  textContainer: {
    paddingTop: 43,
    paddingBottom: 15,
  },
  switchSection: {},
  scrollContainer: {
    backgroundColor: colors.white,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: '#DEE5F5',
    borderStyle: 'solid',
  },
  listStyle: { flexGrow: 1 },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
  },
  boxContainer: {
    width: '100%',

    backgroundColor: '#ECF1FB',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#ECF1FB',
    paddingLeft: 16,
    paddingRight: 16,
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
  },
});

export default PrivacyView;
