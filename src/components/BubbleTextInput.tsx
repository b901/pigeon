import React from 'react';
import { View, StyleSheet, Dimensions, TextInput } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const BubbleTextInput: React.FC<{
  index: number;
  value: string;
  onChangeText: (index: number, text: string) => void;
  onKeyPress: (e: any) => void;
  inputRef: React.RefObject<TextInput>;
  isIncorrect?: boolean;
}> = ({
  index,
  value,
  onChangeText,
  onKeyPress,
  inputRef,
  isIncorrect = false,
}) => {
  const wordNumber = index + 1;

  return (
    <View
      style={[styles.bubbleContainer, isIncorrect && styles.incorrectBubble]}
      accessibilityLabel={`Mnemonic word ${wordNumber}`}>
      <View style={styles.innerBubbleLabel}>
        <CustomText
          text={`${wordNumber}.`}
          variant={'h5.5'}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
      <View style={styles.innerBubbleContent}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          value={value}
          onChangeText={text => onChangeText(index, text)}
          onKeyPress={onKeyPress}
          autoCapitalize="none"
          autoCorrect={false}
          textAlign="center"
        />
      </View>
    </View>
  );
};

const BUBBLE_MARGIN = normalizeSize(5);
const PHRASE_CONTAINER_PADDING = normalizeSize(10);
const PHRASE_CONTAINER_WIDTH = SCREEN_WIDTH * 0.9;
const BUBBLES_PER_ROW = 2;
const BUBBLE_WIDTH =
  (PHRASE_CONTAINER_WIDTH -
    PHRASE_CONTAINER_PADDING * 2 -
    BUBBLE_MARGIN * 2 * BUBBLES_PER_ROW) /
  BUBBLES_PER_ROW;

const styles = StyleSheet.create({
  bubbleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: BUBBLE_WIDTH,
    height: normalizeSize(40),
    backgroundColor: colors.bluishWhiteLight,
    borderRadius: 12,
    paddingVertical: normalizeSize(7.5),
    paddingHorizontal: normalizeSize(15),
    margin: BUBBLE_MARGIN,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
  },
  innerBubbleContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    flex: 0.8,
  },
  innerBubbleLabel: {
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 0.2,
  },

  phraseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalizeSize(20),
    width: PHRASE_CONTAINER_WIDTH,
    padding: PHRASE_CONTAINER_PADDING,
    borderRadius: 12,
  },
  input: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    padding: 0,
    fontSize: normalizeSize(15),
    color: colors.shadowBlue,
    fontWeight: 'medium',
  },
  incorrectBubble: {
    backgroundColor: '#FFEEEE',
    borderColor: colors.red,
  },
});

export default BubbleTextInput;
