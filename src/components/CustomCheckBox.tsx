import React from 'react';
import { StyleSheet, View } from 'react-native';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';

interface CustomCheckBoxProps {
  onPress: (isChecked: boolean) => void;
}

const CustomCheckBox: React.FC<CustomCheckBoxProps> = ({ onPress }) => {
  return (
    <BouncyCheckbox
      iconStyle={styles.icon}
      innerIconStyle={styles.innerIcon}
      onPress={onPress}
      iconComponent={<View />}
      fillColor={colors.primaryBlue}
      unFillColor={colors.bluishWhiteLight}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    borderRadius: normalizeSize(10),
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    width: normalizeSize(30),
    height: normalizeSize(30),
  },
  innerIcon: {
    borderRadius: normalizeSize(10),
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    width: normalizeSize(30),
    height: normalizeSize(30),
  },
});

export default CustomCheckBox;
