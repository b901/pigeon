import React, { useState } from 'react';
import { useRealm, useQuery } from '@realm/react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import DataUsageVisualization from '~components/DataUsageVisualization';
import Button from '~components/Button';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { getMasterKey } from '~utils/masterKey';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const DataAndStorage = () => {
  const [switchValues, setSwitchValues] = useState<{ [key: string]: boolean }>({
    switch1: false,
    switch2: false,
    switch3: false,
    switch4: false,
  });
  const [isDeleting, setIsDeleting] = useState(false);
  const { t } = useTranslation();
  const realm = useRealm();
  const allDidData = useQuery(REALM_SCHEMA_NAMES.DID_DATA);
  const allChats = useQuery(REALM_SCHEMA_NAMES.CHAT);
  const allGroups = useQuery(REALM_SCHEMA_NAMES.GROUP);
  const allMessages = useQuery(REALM_SCHEMA_NAMES.MESSAGE);
  const allContacts = useQuery(REALM_SCHEMA_NAMES.CONTACT);

  const handleSwitchChange = (value: boolean, key: string) => {
    setSwitchValues(prevValues => ({
      ...prevValues,
      [key]: value,
    }));
  };

  const deleteAllDataInSchema = async () => {
    try {
      realm.write(() => {
        [allDidData, allChats, allGroups, allMessages, allContacts].forEach(
          collection => {
            collection.forEach(item => {
              realm.delete(item);
            });
          },
        );
      });
    } catch (error) {
      throw error;
    }
  };

  const handleDeleteAllData = () => {
    Alert.alert(
      t('dataAndStorage.deleteAllData'),
      t('dataAndStorage.deleteAllDataDescription'),
      [
        { text: t('dataAndStorage.cancel'), style: 'cancel' },
        {
          text: t('dataAndStorage.delete'),
          onPress: async () => {
            try {
              setIsDeleting(true);
              const masterKey = await getMasterKey();
              if (!masterKey) {
                throw new Error('Master key not found');
              }

              await deleteAllDataInSchema();

              console.log('All data deleted successfully');
            } catch (error) {
              console.error('Error deleting data:', error);
            } finally {
              setIsDeleting(false);
              console.log('Realm closed');
            }
          },
        },
      ],
    );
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
                loading={isDeleting}
                label={t('dataAndStorage.deleteAllData')}
                onPress={handleDeleteAllData}
                dangerous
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
