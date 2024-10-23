import React, { useEffect, useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import DeviceInfo from 'react-native-device-info';
import { useRealm } from '@realm/react';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { Message, Chat, Group, Contact, Profile } from '~constants/schemas';

const categoryColors = {
  messages: '#007AFF',
  chats: '#FF9500',
  groups: '#FF2D55',
  contacts: '#5856D6',
  profiles: '#FF3B30',
  attachments: '#4CD964',
  unused: '#E5E5EA',
};

const averageSizes = {
  messages: 1024, // 1 KB
  chats: 512, // 0.5 KB
  groups: 1024, // 1 KB
  contacts: 256, // 0.25 KB
  profiles: 5120, // 5 KB
  attachments: 1048576, // 1 MB
};

const formatBytes = (bytes: number, decimals: number = 2): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

const DataUsageVisualization = () => {
  const realm = useRealm();
  const [dataUsage, setDataUsage] = useState({
    messages: 0,
    contacts: 0,
    attachments: 0,
    unused: 0,
  });
  const [totalStorage, setTotalStorage] = useState('');

  useEffect(() => {
    const calculateDataUsage = () => {
      const messages = realm.objects<Message>(REALM_SCHEMA_NAMES.MESSAGE);
      const contacts = realm.objects<Contact>(REALM_SCHEMA_NAMES.CONTACT);

      const attachmentCount = messages.reduce((count, message) => {
        return count + message.didCommMessage.attachments.length;
      }, 0);

      const usage = {
        messages: messages.length * averageSizes.messages,
        contacts: contacts.length * averageSizes.contacts,
        attachments: attachmentCount * averageSizes.attachments,
      };

      const totalUsed = Object.values(usage).reduce(
        (sum, value) => sum + value,
        0,
      );
      const totalCapacity = DeviceInfo.getTotalDiskCapacitySync();
      const unused = Math.max(0, totalCapacity - totalUsed);

      console.log('Total Capacity:', formatBytes(totalCapacity));
      console.log('Total Used:', formatBytes(totalUsed));
      console.log('Unused:', formatBytes(unused));

      setDataUsage({ ...usage, unused });
      setTotalStorage(formatBytes(totalCapacity));
    };

    calculateDataUsage();
    realm.addListener('change', calculateDataUsage);
    return () => {
      realm.removeListener('change', calculateDataUsage);
    };
  }, [realm]);

  const totalUsage = Object.values(dataUsage).reduce(
    (sum, value) => sum + value,
    0,
  );

  const renderSegment = (category: string, value: number) => {
    const percentage = (value / totalUsage) * 100;
    return (
      <View
        key={category}
        style={[
          styles.segment,
          {
            width: `${percentage}%`,
            backgroundColor:
              categoryColors[category as keyof typeof categoryColors],
          },
        ]}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.title}>
        <CustomText
          text="Storage Summary"
          variant={'h4'}
          color={colors.black}
          weight={'semiBold'}
        />
      </View>
      <View style={styles.barContainer}>
        {Object.entries(dataUsage).map(([category, value]) =>
          renderSegment(category, value),
        )}
      </View>
      <View style={styles.categoryContainer}>
        {Object.entries(dataUsage).map(([category, value]) => (
          <TouchableOpacity key={category} style={styles.categoryItem}>
            <View
              style={[
                styles.colorIndicator,
                {
                  backgroundColor:
                    categoryColors[category as keyof typeof categoryColors],
                },
              ]}
            />
            <CustomText
              text={category.charAt(0).toUpperCase() + category.slice(1)}
              variant="h7"
              color={colors.black}
              weight="regular"
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 15,
    padding: normalizeSize(16),
    marginBottom: normalizeSize(20),
  },
  title: {
    marginBottom: normalizeSize(16),
  },
  barContainer: {
    height: normalizeSize(24),
    flexDirection: 'row',
    borderRadius: normalizeSize(12),
    overflow: 'hidden',
    marginBottom: normalizeSize(16),
  },
  segment: {
    height: '100%',
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: normalizeSize(8),
  },
  colorIndicator: {
    width: normalizeSize(12),
    height: normalizeSize(12),
    borderRadius: normalizeSize(6),
    marginRight: normalizeSize(4),
  },
  categoryText: {
    flex: 1,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
});

export default DataUsageVisualization;
