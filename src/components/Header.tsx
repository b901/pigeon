import React from 'react';
import { View, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';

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
    height: normalizeSize(130),
    paddingHorizontal: normalizeSize(30),
    // backgroundColor: 'red',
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
