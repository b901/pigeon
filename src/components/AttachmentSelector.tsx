import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors.ts';
import normalizeSize from '~utils/normalizeSize';
import { Camera, Location, Contacts, Image, File } from '~assets/icons';
import IconButton from '~components/IconButton.tsx';

type AttachmentSelectorProps = {
  handleOpenImagePicker: () => void;
  handleOpenCamera: () => void;
  handleOpenDocumentPicker: () => void;
};

const AttachmentSelector = ({
  handleOpenImagePicker,
  handleOpenCamera,
  handleOpenDocumentPicker,
}: AttachmentSelectorProps) => {
  return (
    <View style={styles.container}>
      <IconButton icon={Image} onPress={handleOpenImagePicker} />
      <IconButton icon={File} onPress={handleOpenDocumentPicker} />
      <IconButton icon={Camera} onPress={handleOpenCamera} />
      <IconButton icon={Contacts} onPress={() => {}} />
      <IconButton icon={Location} onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(43),
    backgroundColor: colors.darkestBlue,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
});

export default AttachmentSelector;
