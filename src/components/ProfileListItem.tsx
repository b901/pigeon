import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import Spacer from '~components/Spacer';

interface IProfileListItemProps {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  text: string;
  onPress: () => void;
  isLast?: boolean;
}

const ProfileListItem: React.FC<IProfileListItemProps> = ({
  icon: Icon,
  text,
  onPress,
  isLast,
}) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <View style={styles.innerContainer}>
          <Icon width={24} height={24} color={colors.black} />
          <Spacer distance={'h5.5'} />
          <CustomText
            text={text}
            variant={'h4'}
            color={'black'}
            weight={'regular'}
          />
        </View>
        {!isLast && <View style={styles.bottomBorder} />}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(52),
    paddingHorizontal: normalizeSize(20),
  },
  innerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomBorder: {
    width: '100%',
    height: 1,
    backgroundColor: colors.bluishWhiteDark,
  },
});

export default ProfileListItem;
