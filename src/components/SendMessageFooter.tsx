import React from 'react';
import { View, StyleSheet, Platform, TextInput } from 'react-native';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import { PaperClip, PaperPlane } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { fontSizes } from '~constants/fonts';
import { Inter_400Regular, useFonts } from '@expo-google-fonts/inter';
import ReplyBox from '~components/ReplyBox';

const SendMessageFooter: React.FC = () => {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <>
      <ReplyBox />
      <View style={styles.container}>
        <IconButton icon={PaperClip} />
        <View style={styles.verticalSeparator} />
        <TextInput
          style={styles.textInput}
          placeholderTextColor={colors.darkBlueGray}
          placeholder={'Type something...'}
        />
        <RoundButton icon={PaperPlane} backgroundColor={colors.primaryBlue} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    height: Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
    backgroundColor: colors.darkestBlue,
    flexDirection: 'row',
    paddingHorizontal: normalizeSize(30),
    alignItems: 'center',
  },
  verticalSeparator: {
    width: 1,
    height: normalizeSize(20),
    backgroundColor: colors.darkBlueGray,
    marginHorizontal: normalizeSize(17),
  },
  textInput: {
    flex: 1,
    fontFamily: 'Inter_400Regular',
    fontSize: fontSizes.h4,
    color: colors.darkBlueGray,
  },
});

export default SendMessageFooter;
