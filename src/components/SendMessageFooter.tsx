import React from 'react';
import { View, StyleSheet, TextInput, Platform } from 'react-native';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import { PaperClip, PaperPlane } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { fontSizes } from '~constants/fonts';
import { Inter_400Regular, useFonts } from '@expo-google-fonts/inter';
import ReplyBox from '~components/ReplyBox';

interface ISendMessageFooterProps {
  chatText: string;
  setChatText: (text: string) => void;
  handleSendMessage: () => void;
  handleOpenImagePicker: () => void;
}

const SendMessageFooter: React.FC<ISendMessageFooterProps> = ({
  chatText,
  setChatText,
  handleSendMessage,
  handleOpenImagePicker,
}) => {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <>
      {/*<ReplyBox />*/}
      <View style={styles.container}>
        <IconButton icon={PaperClip} onPress={handleOpenImagePicker} />
        <View style={styles.verticalSeparator} />
        <TextInput
          value={chatText}
          onChangeText={setChatText}
          style={styles.textInput}
          placeholderTextColor={colors.darkBlueGray}
          placeholder={'Type something...'}
          multiline
          scrollEnabled
        />
        <RoundButton
          icon={PaperPlane}
          backgroundColor={colors.primaryBlue}
          onPress={handleSendMessage}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.darkestBlue,
    flexDirection: 'row',
    paddingHorizontal: normalizeSize(30),
    alignItems: 'center',
    minHeight: Platform.OS === 'ios' ? normalizeSize(100) : normalizeSize(80),
    maxHeight: Platform.OS === 'ios' ? normalizeSize(130) : normalizeSize(125),
    paddingVertical:
      Platform.OS === 'ios' ? normalizeSize(10) : normalizeSize(0),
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
    fontSize: fontSizes['h5.5'],
    color: colors.darkBlueGray,
    paddingHorizontal: normalizeSize(10),
  },
});

export default SendMessageFooter;
