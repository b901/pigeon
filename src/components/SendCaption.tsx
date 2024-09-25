import React, { useState, useCallback } from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
import RoundButton from '~components/RoundButton';
import { PaperPlane } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { fontSizes } from '~constants/fonts';
import Spacer from '~components/Spacer';

const SendCaption = () => {
  const [caption, setCaption] = useState('');

  const handleSend = useCallback(() => {
    if (caption.trim() === '') {
      return;
    }
    setCaption('');
  }, [caption]);

  return (
    <View style={styles.container}>
      <TextInput
        placeholder={'Add a caption...'}
        onChangeText={setCaption}
        value={caption}
        style={styles.textInput}
        placeholderTextColor={colors.darkGray}
        multiline
      />
      <Spacer distance={'h5'} />
      <RoundButton
        icon={PaperPlane}
        backgroundColor={colors.primaryBlue}
        customIconStyle={styles.icon}
        onPress={handleSend}
        disabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: normalizeSize(20),
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: 'transparent',
    paddingHorizontal: normalizeSize(26),
    paddingVertical: normalizeSize(10),
    minHeight: normalizeSize(38),
    maxHeight: normalizeSize(120),
  },
  textInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    borderRadius: normalizeSize(20),
    paddingHorizontal: normalizeSize(19),
    paddingVertical: normalizeSize(6),
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h6,
    color: colors.darkGray,
  },
  icon: {
    marginRight: 3,
    marginTop: 3,
  },
});

export default SendCaption;
