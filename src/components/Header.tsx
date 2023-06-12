import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';

interface HeaderProps {
  RightButton?: React.FC;
  LeftButton?: React.FC;
  Title?: React.JSX.Element;
  Icon?: React.JSX.Element;
  titleCenter?: boolean;
}

const Header: React.FC<HeaderProps> = ({
  RightButton,
  LeftButton,
  Title,
  Icon,
  titleCenter,
}) => (
  <View style={styles.container}>
    <View style={styles.left}>
      {Icon}
      {LeftButton && <LeftButton />}
      {Title && !titleCenter && Title}
    </View>
    {titleCenter && Title && Title}
    <View style={styles.right}>{RightButton && <RightButton />}</View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    width: '100%',
    height: Platform.OS === 'ios' ? normalizeSize(130) : normalizeSize(100),
    paddingHorizontal: normalizeSize(30),
    backgroundColor: colors.white,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default Header;
