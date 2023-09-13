import React, {
  ChangeEvent,
  Dispatch,
  ReactElement,
  SetStateAction,
} from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import DropDownPicker, { ItemType } from 'react-native-dropdown-picker';
import { useFonts, Inter_400Regular } from '@expo-google-fonts/inter';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import { fontSizes } from '~constants/fonts';

interface CustomDropdownPickerProps {
  placeholder: string;
  closeAfterSelecting: boolean;
  open: boolean;
  value: string;
  items: ItemType<string>[];
  setOpen: Dispatch<SetStateAction<boolean>>;
  setValue: Dispatch<SetStateAction<any>>;
  ArrowDownIconComponent: (props: {
    style: StyleProp<ViewStyle>;
  }) => ReactElement<any, any>;
  ArrowUpIconComponent: (props: {
    style: StyleProp<ViewStyle>;
  }) => ReactElement<any, any>;
}

const CustomDropdownPicker: React.FC<CustomDropdownPickerProps> = ({
  placeholder,
  closeAfterSelecting,
  open,
  value,
  items,
  setOpen,
  setValue,
  ArrowDownIconComponent,
  ArrowUpIconComponent,
}) => {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <DropDownPicker
      dropDownContainerStyle={styles.dropDownContainer}
      style={styles.container}
      placeholder={placeholder}
      closeAfterSelecting={closeAfterSelecting}
      open={open}
      value={value}
      items={items}
      setOpen={setOpen}
      setValue={setValue}
      showTickIcon={false}
      textStyle={styles.text}
      ArrowDownIconComponent={ArrowDownIconComponent}
      ArrowUpIconComponent={ArrowUpIconComponent}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.bluishWhiteLight,
    borderWidth: 1,
    borderRadius: normalizeSize(10),
    borderColor: colors.bluishWhiteDark,
    paddingHorizontal: normalizeSize(15),
  },
  dropDownContainer: {
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
  },
  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h6,
    color: colors.darkGray,
  },
});

export default CustomDropdownPicker;
