import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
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
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';

type PopUpType = 'message' | 'contact' | 'chat';

const screenWidth = Dimensions.get('screen').width;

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
      icon: DeleteItem,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Mute',
      icon: DeleteItem,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Hide',
      icon: DeleteItem,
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
  contact: [
    {
      label: 'Favorites',
      icon: DeleteItem,
      func: () => {},
    },
    {
      label: 'Chat',
      icon: DeleteItem,
      func: () => {},
      color: colors.shadowBlue,
    },
    {
      label: 'Call',
      icon: DeleteItem,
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
};

const LongPressPopUp = ({
  type = 'message',
  index,
}: {
  type: PopUpType;
  index: number;
}) => {
  const renderButtons = () => {
    return POP_UP_BUTTONS[type].map((item: any, i: number) => {
      const isLast = i === POP_UP_BUTTONS[type].length - 1;
      const isFirst = i === 0;

      return (
        <MenuOption
          key={item.label}
          style={[
            styles.button,
            !isLast && styles.buttonBottomBorder,
            isLast && styles.buttonBottomRadius,
            isFirst && styles.buttonTopRadius,
          ]}
          onSelect={() => {}}>
          <CustomText
            variant={'h4'}
            text={item.label}
            weight={'regular'}
            color={item.color}
          />
          {item.icon()}
        </MenuOption>
      );
    });
  };

  return (
    <Menu key={`menu_${index}`} name={`menu_${index}`} style={styles.container}>
      <MenuTrigger customStyles={{ triggerOuterWrapper: styles.trigger }} />
      <MenuOptions optionsContainerStyle={styles.menuOptions}>
        {renderButtons()}
      </MenuOptions>
    </Menu>
  );
};

const styles = StyleSheet.create({
  container: {
    width: normalizeSize(190),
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
  trigger: {
    top: normalizeSize(55 + 16),
    right: normalizeSize((screenWidth - 250) / 2),
  },
  menuOptions: {
    shadowColor: colors.black,
    shadowOpacity: 0.3,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 5,
    elevation: 5,
    borderRadius: normalizeSize(16),
  },
});

export default LongPressPopUp;
