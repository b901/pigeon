import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import ReusableSwitch from '~components/Switch';
import { useTranslation } from '~providers/LanguageSwitchProvider';

const PrivacyView = () => {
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
            text={t('privacy.screenSecurity')}
            variant={'h4'}
            color={colors.darkGray}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('privacy.lockSession')}
              variant={'h4'}
              color={colors.black}
              weight={'semiBold'}
            />
          </View>
          <View style={[styles.switchSection, styles.borderBottom]}>
            <ReusableSwitch
              value={switchValues.switch1}
              onValueChange={value => handleSwitchChange(value, 'switch1')}
              label={t('privacy.requireFingerprint')}
              switchKey="switch1"
            />
          </View>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('privacy.screenSecurityBig')}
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
              label={t('privacy.blockScreenshot')}
            />
          </View>
        </View>

        <View style={styles.textContainer}>
          <CustomText
            text={t('privacy.readReceipts')}
            variant={'h4'}
            color={colors.darkGray}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('privacy.readReceipts')}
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
              label={t('privacy.sendReadReceipts')}
            />
          </View>
        </View>
        <View style={styles.textContainer}>
          <CustomText
            text={t('privacy.typingIndicators')}
            variant={'h4'}
            color={colors.darkGray}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('privacy.typingIndicators')}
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
              label={t('privacy.seeAndShare')}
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
    paddingHorizontal: normalizeSize(20),
    paddingBottom: normalizeSize(60),
    marginTop: normalizeSize(10),
  },
  boxTextContainer: {
    paddingVertical: normalizeSize(15),
  },
  textContainer: {
    marginTop: normalizeSize(20),
    marginBottom: normalizeSize(10),
  },
  switchSection: {},
  scrollContainer: {},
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
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingHorizontal: normalizeSize(16),
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
  },
  borderBottom: {
    borderColor: colors.gray,
    borderBottomWidth: 1,
  },
});

export default PrivacyView;
