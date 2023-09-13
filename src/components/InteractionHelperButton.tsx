import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

interface IInteractionHelperButton {
  onPress: () => void;
  label: string;
  disabled?: boolean;
}

const InteractionHelperButton: React.FC<IInteractionHelperButton> = ({
  onPress,
  label,
  disabled,
}) => {
  return (
    <Pressable onPress={onPress} disabled={disabled}>
      <View style={styles.container}>
        <CustomText
          variant={'h7'}
          text={label}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: normalizeSize(24),
    paddingVertical: normalizeSize(6),
    borderRadius: 50,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default InteractionHelperButton;
