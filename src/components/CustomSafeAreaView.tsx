import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import normalizeSize from '~utils/normalizeSize';

interface CustomSafeAreaViewProps {
  children: React.ReactNode;
}

const CustomSafeAreaView: React.FC<CustomSafeAreaViewProps> = ({
  children,
}) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? normalizeSize(50) : undefined,
  },
});

export default CustomSafeAreaView;
