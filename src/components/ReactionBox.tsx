import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import CustomText from '~components/CustomText';
import { fontSizes } from '~constants/fonts';
import normalizeSize from '~utils/normalizeSize';

type ReactionBoxVariants =
  | 'h0'
  | 'h1'
  | 'h1.5'
  | 'h2'
  | 'h2.5'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h5.5'
  | 'h6'
  | 'h7'
  | 'h8';

const REACTIONS_MAP = {
  like: '👍',
  love: '❤️',
  haha: '😂',
  wow: '😮',
  sad: '😢',
  angry: '😡',
  cool: '😎',
  dislike: '👎',
  nice: '🙌',
};

type ReactionBoxProps = {
  reactions: any[];
  variant: ReactionBoxVariants;
};

const ReactionBox = ({ reactions, variant }: ReactionBoxProps) => {
  const validReactions = reactions.filter(reaction => reaction.emoji);

  console.log('Valid reactions', validReactions);

  return (
    <View style={styles(variant, validReactions.length).container}>
      {validReactions.map((reaction, index) => (
        <CustomText
          key={reaction.emoji + index}
          variant={variant}
          text={REACTIONS_MAP[reaction.emoji as keyof typeof REACTIONS_MAP]}
          customStyle={styles().emoji}
        />
      ))}
    </View>
  );
};

const styles = (
  variant: ReactionBoxVariants = 'h8',
  reactionsLength: number = 0,
) => {
  const emojiWidth = fontSizes[variant];
  const totalEmojiWidth = reactionsLength * emojiWidth;
  const multiplier = reactionsLength > 1 ? 10 : 7;
  const totalPadding = normalizeSize(2) * multiplier;
  const calculatedWidth = totalEmojiWidth + totalPadding;

  return StyleSheet.create({
    container: {
      position: 'absolute',
      flexDirection: 'row',
      justifyContent: reactionsLength > 1 ? 'space-between' : 'center',
      alignItems: 'center',
      borderRadius: 100,
      backgroundColor: colors.gray,
      bottom: -fontSizes[variant],
      right: 0,
      borderWidth: 1,
      width: calculatedWidth,
      borderColor: colors.white,
      paddingHorizontal: normalizeSize(4),
    },
    emoji: {
      color: colors.black,
      marginBottom: normalizeSize(2),
    },
  });
};

export default ReactionBox;
