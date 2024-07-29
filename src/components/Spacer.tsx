import React from 'react';
import { View, StyleSheet } from 'react-native';
import { distances } from '~constants/distances';

type Distance =
  | 'h1'
  | 'h1.5'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h5.5'
  | 'h6'
  | 'h6.5'
  | 'h7';

interface SpacerProps {
  vertical?: boolean;
  distance: Distance;
  negative?: boolean;
}

const Spacer: React.FC<SpacerProps> = ({ vertical, negative, distance }) => {
  if (vertical) {
    if (negative) {
      return <View style={styles(distances[distance]).nergativeVertical} />;
    }
    return <View style={styles(distances[distance]).vertical} />;
  }

  if (negative) {
    return <View style={styles(distances[distance]).negativeHorizontal} />;
  }
  return <View style={styles(distances[distance]).horizontal} />;
};

const styles = (distance: number) =>
  StyleSheet.create({
    vertical: {
      width: '100%',
      height: distance,
    },
    horizontal: {
      height: '100%',
      width: distance,
    },
    nergativeVertical: {
      marginBottom: -distance,
    },
    negativeHorizontal: {
      marginRight: -distance,
    },
  });

export default Spacer;
