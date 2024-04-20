import React from 'react';
import { View, StyleSheet, Platform, StatusBar } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import { LinearGradient } from 'react-native-linear-gradient';

interface CustomSafeAreaViewProps {
  children: React.ReactNode;
}

const CustomSafeAreaView: React.FC<CustomSafeAreaViewProps> = ({
  children,
}) => {
  return (
    <View style={styles.container}>
      {/*<LinearGradient*/}
      {/*  colors={[*/}
      {/*    '#FFF4E6',*/}
      {/*    '#FFE3F1',*/}
      {/*    '#F8E1FF',*/}
      {/*    '#DBEBFF',*/}
      {/*    '#E6FEF3',*/}
      {/*    '#E4FFEB',*/}
      {/*  ]}*/}
      {/*  start={{ x: 0.0, y: 0.0 }}*/}
      {/*  end={{ x: 1.0, y: 1.0 }}*/}
      {/*  locations={[0, 0.165, 0.345, 0.59, 0.825, 1]}*/}
      {/*  style={styles.linearGradientBackground}>*/}
      {/*  <StatusBar barStyle="dark-content" />*/}
      {/*</LinearGradient>*/}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? normalizeSize(50) : undefined,
  },
  linearGradientBackground: {
    height: 100, // Adjust this to ensure it covers the status bar area
    width: '110%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
});

export default CustomSafeAreaView;
