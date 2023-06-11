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
      innerIconStyle={styles.innerIcon}
      onPress={onPress}
      iconComponent={<View />}
      fillColor={colors.primaryBlue}
      unfillColor={colors.bluishWhiteLight}
    />
  );
};

const styles = StyleSheet.create({
  innerIcon: {
    borderRadius: normalizeSize(10),
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
  },
});

export default CustomCheckBox;
