import React, { useEffect, useState } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import SCREENS from '~constants/screens';
import Spacer from '~components/Spacer';
import Avatar from '~components/Avatar';
import LongPressPopUp from '~components/LongPressPopUp';
import { withMenuContext } from 'react-native-popup-menu';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

interface ChatCardProps {
  isLast?: boolean;
  data?: any;
  ctx: any;
}

export const ChatCardBase: React.FC<ChatCardProps> = ({
  isLast,
  data,
  ctx,
}) => {
  const navigation = useNavigation<any>();
  const { walletRead, walletReady } = useWallet();
  const [chatData, setChatData] = useState<any>(null);

  useEffect(() => {
    if (walletReady && data) {
      const chatMemberId = data.members?.[0];

      const contacts = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: `_id == "${chatMemberId}"`,
      });

      const dataToSet = {
        ...data,
        members: contacts,
      };

      setChatData(dataToSet);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, walletReady]);

  const handleLongPress = () => {
    ctx.menuActions.openMenu(`menu_${data._id}`);
  };

  const renderNewLabelOrDate = () => {
    if (chatData?.isNew) {
      return (
        <View style={styles.newLabelContainer}>
          <CustomText
            variant={'h7'}
            text={'NEW'}
            color={colors.white}
            weight={'medium'}
          />
        </View>
      );
    }

    return (
      <>
        <CustomText
          text={'12:33 PM'}
          color={colors.shadowBlue}
          variant={'h7'}
          weight={'medium'}
        />
        <View style={styles.dot}>
          <CustomText
            variant={'h7'}
            text={'2'}
            color={colors.white}
            weight={'medium'}
          />
        </View>
      </>
    );
  };

  const renderLinearGradient = () => {
    if (!chatData?.isNew) {
      return (
        <LinearGradient
          pointerEvents={'none'}
          colors={['rgba(255, 255, 255, 0)', colors.white]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        />
      );
    }
  };

  return (
    <Pressable
      style={styles.pressableContainer}
      onLongPress={handleLongPress}
      onPress={() =>
        navigation.navigate(SCREENS.CHAT, { chatId: chatData?._id })
      }>
      <LongPressPopUp type={'chat'} name={`menu_${data._id}`} />
      <View style={styles.containerNewChat}>
        <View style={styles.imageContainer}>
          <Avatar
            avatar={chatData?.members?.[0].avatar}
            displayName={chatData?.members?.[0].displayName}
            variant={'h4'}
          />
        </View>
        <Spacer distance={'h5'} />
        <View style={styles.textContainer}>
          <CustomText
            variant={'h4'}
            color={colors.black}
            text={chatData?.members?.[0].displayName}
            weight={'medium'}
          />
          <CustomText
            variant={'h6'}
            color={colors.darkGray}
            weight={'regular'}
            text={chatData?.isNew ? 'Start chatting now!' : ''}
            numberOfLines={1}
          />
          {renderLinearGradient()}
        </View>
        <View style={styles.dateContainer}>{renderNewLabelOrDate()}</View>
      </View>
      {!isLast && <View style={styles.bottomBorder} />}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  pressableContainer: {
    paddingHorizontal: normalizeSize(30),
    marginBottom: normalizeSize(30),
    alignItems: 'center',
  },
  imageContainer: {
    justifyContent: 'center',
    width: normalizeSize(55),
  },
  textContainer: {
    justifyContent: 'center',
    flex: 1,
  },
  dateContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  bottomBorder: {
    height: 1,
    width: '80%',
    backgroundColor: colors.bluishWhiteDark,
    marginTop: normalizeSize(30),
  },
  dot: {
    width: normalizeSize(19),
    height: normalizeSize(19),
    borderRadius: normalizeSize(19 / 2),
    backgroundColor: colors.primaryBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  gradient: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '50%',
  },
  newLabelContainer: {
    paddingVertical: normalizeSize(4),
    paddingHorizontal: normalizeSize(7),
    backgroundColor: colors.primaryBlue,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: normalizeSize(15),
  },
  containerNewChat: {
    backgroundColor: colors.paleBlue,
    width: '100%',
    flexDirection: 'row',
    borderRadius: 100,
    // paddingVertical: normalizeSize(15),
  },
});

const ChatCard = withMenuContext(ChatCardBase);

export default ChatCard;
