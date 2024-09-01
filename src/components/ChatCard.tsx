import React, { useEffect, useMemo } from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import Spacer from '~components/Spacer';
import Avatar from '~components/Avatar';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys.ts';
import { formatDate } from '~utils/strings';

type ChatCardProps = {
  isLast?: boolean;
  data?: any;
};

export const ChatCard: React.FC<ChatCardProps> = ({ isLast, data }) => {
  const realm = useRealm();
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const [chatData, setChatData] = React.useState<any>(null);

  const messagesData: any = useMemo(() => {
    return realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${chatData?._id}"`);
  }, [chatData, realm]);

  const lastMessage =
    messagesData?.[messagesData.length - 1]?.didCommMessage?.body?.textMessage;

  const messagesFilteredByStatusAndFrom = useMemo(() => {
    return messagesData.filtered(
      `status != "read" && didCommMessage.from != "${chatData?.members[0].myDid}"`,
    );
  }, [messagesData, chatData]);

  const handleNavigateToChat = () => {
    if (chatData?.isNew) {
      realm.write(() => {
        const objectToUpdate = realm.objectForPrimaryKey(
          REALM_SCHEMA_NAMES.CHAT,
          chatData?._id,
        );

        if (objectToUpdate) {
          objectToUpdate.isNew = false;
        }
      });
    }
    navigation.navigate(SCREENS.CHAT, { chatId: chatData?._id });
  };

  useEffect(() => {
    if (data) {
      const chatMemberId = data.members?.[0];

      const contacts = realm
        .objects(REALM_SCHEMA_NAMES.CONTACT)
        .filtered(`_id == "${chatMemberId}"`);

      setChatData({
        ...data,
        members: contacts,
      });
    }
  }, [data, realm]);

  const renderDot = () => {
    if (messagesFilteredByStatusAndFrom.length > 0) {
      return (
        <View style={styles.dot}>
          <CustomText
            variant={'h7'}
            text={
              messagesFilteredByStatusAndFrom.length >= 10
                ? '9+'
                : messagesFilteredByStatusAndFrom.length.toString()
            }
            color={colors.white}
            weight={'medium'}
          />
        </View>
      );
    }

    return null;
  };

  const renderNewLabelOrDate = () => {
    if (chatData?.isNew) {
      return (
        <View style={styles.newLabelContainer}>
          <CustomText
            variant={'h7'}
            text={t('NEW')}
            color={colors.white}
            weight={'medium'}
          />
        </View>
      );
    }

    return (
      <>
        <CustomText
          text={formatDate(chatData?.members[0].createdAt)}
          color={colors.shadowBlue}
          variant={'h7'}
          weight={'medium'}
        />
        {renderDot()}
      </>
    );
  };

  return (
    <Pressable style={styles.pressableContainer} onPress={handleNavigateToChat}>
      <View
        style={[
          styles.containerChat,
          chatData?.isNew && styles.containerNewChat,
        ]}>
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
            customStyle={styles.lastText}
            variant={'h6'}
            color={colors.darkGray}
            weight={'regular'}
            text={
              chatData?.isNew || !lastMessage ? t('startChatNow') : lastMessage
            }
            numberOfLines={1}
          />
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
  newLabelContainer: {
    paddingVertical: normalizeSize(4),
    paddingHorizontal: normalizeSize(7),
    backgroundColor: colors.primaryBlue,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: normalizeSize(15),
  },
  containerChat: {
    width: '100%',
    flexDirection: 'row',
  },
  containerNewChat: {
    backgroundColor: colors.paleBlue,
    borderRadius: 100,
  },
  lastText: {
    maxWidth: '95%',
  },
});

export default ChatCard;
