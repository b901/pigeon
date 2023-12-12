import React, { useState } from 'react';
import { View, StyleSheet, TextInput } from 'react-native';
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
}

const SendMessageFooter: React.FC<ISendMessageFooterProps> = ({
  chatText,
  setChatText,
}) => {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
  });
  const [height, setHeight] = useState(normalizeSize(40)); // Initial height for one line

  if (!fontsLoaded) {
    return null;
  }

  const handleSizeChange = (event: any) => {
    setHeight(event.nativeEvent.contentSize.height);
  };

  const lineHeight = normalizeSize(fontSizes.h4 * 1.4); // Assuming line height is 1.4 times the font size
  const maxInputHeight = lineHeight * 4; // Max height for 4 lines

  return (
    <>
      {/*<ReplyBox />*/}
      <View
        style={[
          styles.container,
          { height: Math.min(maxInputHeight, height + normalizeSize(20)) },
        ]}>
        <IconButton icon={PaperClip} />
        <View style={styles.verticalSeparator} />
        <TextInput
          value={chatText}
          onChangeText={setChatText}
          onContentSizeChange={handleSizeChange}
          style={[
            styles.textInput,
            { height: Math.min(maxInputHeight, height) },
          ]}
          placeholderTextColor={colors.darkBlueGray}
          placeholder={'Type something...'}
          multiline
          // numberOfLines prop is not needed as we are controlling height manually
        />
        <RoundButton icon={PaperPlane} backgroundColor={colors.primaryBlue} />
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
    paddingHorizontal: normalizeSize(10), // Added padding for text input
  },
});

export default SendMessageFooter;
