import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ListItem from '~components/ListItem';
import Button from '~components/Button';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import SCREENS from '~constants/screens';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { FlashList } from '@shopify/flash-list';
// import { useTranslation } from '~providers/LanguageSwitchProvider';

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

const BackupsView = () => {
  useChangeAndroidNavBarColor();
  const navigation = useNavigation<any>();

  const renderItem = ({ item, index }: { item: IItem; index: number }) => {
    return (
      <ListItem
        text={item.text}
        subText={item.date}
        isLast={index === LIST_ITEMS.length - 1}
      />
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.listStyle}>
        <FlashList
          estimatedItemSize={normalizeSize(70)}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          data={LIST_ITEMS}
          renderItem={renderItem}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          onPress={() => navigation.navigate(SCREENS.CREATE_BACKUP)}
          label={'Create a backup'}
          ternary
        />
        <Spacer distance={'h1'} vertical />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  listStyle: { flexGrow: 1 },
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
  },
  buttonContainer: {
    alignItems: 'center',
    width: '100%',
  },
});

export default BackupsView;
