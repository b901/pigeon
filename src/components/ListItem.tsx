import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import Spacer from '~components/Spacer';

interface IListItemProps {
  text: string;
  subText?: string;
  isLast?: boolean;
}

const ListItem: React.FC<IListItemProps> = ({ text, subText, isLast }) => {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <CustomText
          text={text}
          variant={'h4'}
          color={colors.black}
          weight={'medium'}
        />
        {subText && (
          <CustomText
            text={subText}
            variant={'h7'}
            color={colors.darkGray}
            weight={'medium'}
          />
        )}
      </View>
      {!isLast && <Spacer distance={'h6'} vertical />}
      {!isLast && <View style={styles.bottomBorder} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(60),
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  bottomBorder: {
    width: '85%',
    height: 1,
    backgroundColor: colors.bluishWhiteDark,
    alignSelf: 'center',
  },
});

export default ListItem;
