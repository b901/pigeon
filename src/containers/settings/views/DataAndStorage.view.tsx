import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import DataUsageVisualization from '~components/DataUsageVisualization';
import Button from '~components/Button';
import { useTranslation } from '~providers/LanguageSwitchProvider';

const DataAndStorage = () => {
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
            text={t('dataAndStorage.storageSummary')}
            variant={'h4'}
            color={colors.darkGray}
            weight={'regular'}
          />
        </View>
        <DataUsageVisualization />
        <View style={styles.textContainer}>
          <CustomText
            text={t('dataAndStorage.manageYourData')}
            variant={'h4'}
            color={colors.darkGray}
            weight={'regular'}
          />
        </View>
        <View style={styles.boxContainer}>
          <View style={styles.boxTextContainer}>
            <CustomText
              text={t('dataAndStorage.deleteAllData')}
              variant={'h4'}
              color={colors.black}
              weight={'semiBold'}
            />
          </View>
          <View style={styles.label}>
            <CustomText
              text={t('dataAndStorage.deleteAllDataDescription')}
              variant={'h5.5'}
              color={colors.darkGray}
              weight={'medium'}
            />
            <View style={styles.buttonContainer}>
              <Button
                label={t('dataAndStorage.deleteAllData')}
                onPress={() => {}}
                secondary
              />
            </View>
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
    paddingBottom: normalizeSize(15),
  },
  textContainer: {
    marginTop: normalizeSize(20),
    marginBottom: normalizeSize(10),
  },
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
    padding: normalizeSize(25),
    paddingHorizontal: normalizeSize(16),
  },
  buttonContainer: {
    marginTop: normalizeSize(20),
    alignItems: 'center',
    width: '100%',
  },
  label: {},
});

export default DataAndStorage;
