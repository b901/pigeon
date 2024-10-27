import React, { FC } from 'react';
import { View, Switch as RNSwitch, StyleSheet } from 'react-native';
import CustomText from './CustomText';
import { colors } from '~constants/colors';

interface SwitchProps {
  value: boolean;
  onValueChange: (value: boolean, key: string) => void;
  label: string;
  switchKey: string; // Unique key for each switch
}

const ReusableSwitch: FC<SwitchProps> = ({
  value,
  onValueChange,
  label,
  switchKey,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.label}>
        <CustomText
          text={`${label}`}
          variant={'h5.5'}
          color={colors.darkGray}
          weight={'medium'}
        />
      </View>

      <View style={styles.switch}>
        <RNSwitch
          value={value}
          onValueChange={newValue => onValueChange(newValue, switchKey)}
          trackColor={{ false: '#DEE5F5', true: '#9FBCFF' }}
          thumbColor={value ? '#2E63C9' : '#A7B4D2'}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 23,
  },
  label: {
    width: '80%',
  },
  switch: {
    paddingLeft: 10,
  },
});

export default ReusableSwitch;
