import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import {
  ReplyToMessage,
  CopyMessage,
  ReactToMessage,
  PinMessage,
  DeleteItem,
} from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';

type PopUpType = 'message' | 'contact' | 'chat';

const POP_UP_BUTTONS: any = {
  message: [
    {
      label: 'Reply',
      icon: ReplyToMessage,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Copy',
      icon: CopyMessage,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'React',
      icon: ReactToMessage,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Pin',
      icon: PinMessage,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Delete',
      icon: DeleteItem,
      func: () => {},
      color: colors.red,
    },
  ],
  chat: [
    {
      label: 'Pin',
      icon: '',
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Mute',
      icon: '',
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Hide',
      icon: '',
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Delete',
      icon: '',
      func: () => {},
      color: colors.red,
    },
  ],
  contact: [
    {
      label: 'Favorites',
      icon: '',
      func: () => {},
    },
    {
      label: 'Chat',
      icon: '',
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Call',
      icon: '',
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Delete',
      icon: '',
      func: () => {},
      color: colors.red,
    },
  ],
};

const LongPressPopUp = ({ type = 'message' }: { type: PopUpType }) => {
  const renderButtons = () => {
    return POP_UP_BUTTONS[type].map((item: any, index: number) => {
      const isLast = index === POP_UP_BUTTONS[type].length - 1;
      const isFirst = index === 0;

      return (
        <Pressable
          style={[
            styles.button,
            !isLast && styles.buttonBottomBorder,
            isLast && styles.buttonBottomRadius,
            isFirst && styles.buttonTopRadius,
          ]}
          onPress={item.onPress}>
          <CustomText
            variant={'h4'}
            text={item.label}
            weight={'regular'}
            color={item.color}
          />
          {item.icon()}
        </Pressable>
      );
    });
  };

  return <View style={styles.container}>{renderButtons()}</View>;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    backgroundColor: colors.tertiaryBlue,
    width: normalizeSize(191),
    borderRadius: normalizeSize(16),
    paddingVertical: normalizeSize(5),
  },
  button: {
    width: '100%',
    height: normalizeSize(40),
    backgroundColor: colors.tertiaryBlue,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: normalizeSize(20),
    justifyContent: 'space-between',
  },
  buttonBottomBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.lightPigeonBlue,
  },
  buttonTopRadius: {
    borderTopRightRadius: normalizeSize(16),
    borderTopLeftRadius: normalizeSize(16),
  },
  buttonBottomRadius: {
    borderBottomLeftRadius: normalizeSize(16),
    borderBottomRightRadius: normalizeSize(16),
  },
});

export default LongPressPopUp;
