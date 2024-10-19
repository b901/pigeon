import React, { useEffect, useMemo, useCallback } from 'react';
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
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { formatDate } from '~utils/strings';
import Reanimated, {
  useAnimatedStyle,
  SharedValue,
} from 'react-native-reanimated';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';

type ChatCardProps = {
  isLast?: boolean;
  data?: any;
};

interface RightActionsProps {
  dragX: SharedValue<number>;
  handleMarkAsUnread: () => void;
  handleDelete: () => void;
}

const RightActions: React.FC<RightActionsProps> = React.memo(
  ({ dragX, handleMarkAsUnread, handleDelete }) => {
    const { t } = useTranslation();

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: dragX.value + 160 }],
    }));

    return (
      <Reanimated.View style={[styles.rightActionsContainer, animatedStyle]}>
        <Pressable
          style={styles.markAsUnreadButton}
          onPress={handleMarkAsUnread}
          accessibilityLabel={t('Mark as Unread')}
          accessibilityRole="button">
          <CustomText
            text={t('Mark as Unread')}
            color={colors.white}
            weight={'medium'}
          />
        </Pressable>
        <Pressable
          style={styles.deleteButton}
          onPress={handleDelete}
          accessibilityLabel={t('Delete')}
          accessibilityRole="button">
          <CustomText
            text={t('Delete')}
            color={colors.white}
            weight={'medium'}
          />
        </Pressable>
      </Reanimated.View>
    );
  },
);

export const ChatCard: React.FC<ChatCardProps> = ({ data }) => {
  const realm = useRealm();
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const [chatData, setChatData] = React.useState<any>(null);

  const isNew = chatData?.isNew;
  const createdAt = chatData?.members[0].createdAt;

  const handleMarkAsUnread = useCallback(() => {
    console.log('Mark as unread pressed');
  }, []);

  const handleDelete = useCallback(() => {
    realm.write(() => {
      const chatToDelete = realm.objectForPrimaryKey(
        REALM_SCHEMA_NAMES.CHAT,
        chatData?._id,
      );

      const messagesToDelete = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatData?._id}"`);

      if (chatToDelete) {
        realm.delete(chatToDelete);
      }

      if (messagesToDelete.length > 0) {
        realm.delete(messagesToDelete);
      }
    });
  }, [realm, chatData?._id]);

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

  const handleNavigateToChat = useCallback(() => {
    if (isNew) {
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
  }, [isNew, chatData?._id, realm, navigation]);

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

  const renderDot = useCallback(() => {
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
  }, [messagesFilteredByStatusAndFrom.length]);

  const renderNewLabelOrDate = useCallback(() => {
    if (isNew) {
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
          text={formatDate(createdAt)}
          color={colors.shadowBlue}
          variant={'h7'}
          weight={'medium'}
        />
        {renderDot()}
      </>
    );
  }, [isNew, createdAt, renderDot, t]);

  const renderRightActions = useCallback(
    (_: SharedValue<number>, dragX: SharedValue<number>) => (
      <RightActions
        dragX={dragX}
        handleDelete={handleDelete}
        handleMarkAsUnread={handleMarkAsUnread}
      />
    ),
    [handleDelete, handleMarkAsUnread],
  );

  return (
    <ReanimatedSwipeable
      renderRightActions={renderRightActions}
      friction={2}
      rightThreshold={40}>
      <Pressable
        style={styles.pressableContainer}
        onPress={handleNavigateToChat}>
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
                chatData?.isNew || !lastMessage
                  ? t('startChatNow')
                  : lastMessage
              }
              numberOfLines={1}
            />
          </View>
          <View style={styles.dateContainer}>{renderNewLabelOrDate()}</View>
        </View>
      </Pressable>
    </ReanimatedSwipeable>
  );
};

const styles = StyleSheet.create({
  pressableContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingVertical: normalizeSize(10),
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
  rightActionsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 160, // Total width for two buttons (80 each)
  },
  markAsUnreadButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    backgroundColor: colors.orange, // Customize as needed
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 80,
    height: '100%',
    backgroundColor: colors.red, // Customize as needed
  },
});

export default ChatCard;
