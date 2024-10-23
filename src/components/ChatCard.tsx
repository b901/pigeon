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
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { DeleteChatIcon, PinChatIcon } from '~assets/svg/icons';

const BUTTON_WIDTH = normalizeSize(49);
const OPEN_THRESHOLD = -45;
const TOTAL_BUTTONS_WIDTH = BUTTON_WIDTH * 2;
const OPEN_VELOCITY_THRESHOLD = -400;
const CLOSE_VELOCITY_THRESHOLD = 50;

const ReanimatedPressable = Reanimated.createAnimatedComponent(Pressable);

type ChatCardProps = {
  isLast?: boolean;
  data?: any;
  setChatIdToDelete: () => void;
};

interface RightActionsProps {
  handlePinChat: () => void;
  setChatIdToDelete: () => void;
}

const RightActions: React.FC<RightActionsProps> = React.memo(
  ({ handlePinChat, setChatIdToDelete }) => {
    const { t } = useTranslation();

    return (
      <View style={styles.rightActionsContainer}>
        <Pressable
          style={styles.pinButton}
          onPress={handlePinChat}
          accessibilityLabel={t('Mark as Unread')}
          accessibilityRole="button">
          <PinChatIcon />
        </Pressable>
        <Pressable
          style={styles.deleteButton}
          onPress={setChatIdToDelete}
          accessibilityLabel={t('Delete')}
          accessibilityRole="button">
          <DeleteChatIcon />
        </Pressable>
      </View>
    );
  },
);

export const ChatCard: React.FC<ChatCardProps> = ({
  data,
  setChatIdToDelete,
}) => {
  const realm = useRealm();
  const navigation = useNavigation<any>();
  const { t } = useTranslation();
  const [chatData, setChatData] = React.useState<any>(null);

  const translateX = useSharedValue(0);
  const contextX = useSharedValue(0);

  const isNew = chatData?.isNew;
  const createdAt = chatData?.members?.[0]?.createdAt;

  const panGesture = Gesture.Pan()
    .onStart(() => {
      contextX.value = translateX.value;
    })
    .onUpdate(event => {
      const newTranslateX = contextX.value + event.translationX;
      const adjustedTranslateX =
        newTranslateX < 0 ? newTranslateX * 0.7 : newTranslateX * 0.9;

      translateX.value = Math.min(
        0,
        Math.max(-TOTAL_BUTTONS_WIDTH, adjustedTranslateX),
      );
    })
    .onEnd(event => {
      if (translateX.value > -TOTAL_BUTTONS_WIDTH / 2) {
        if (event.velocityX >= CLOSE_VELOCITY_THRESHOLD) {
          translateX.value = withTiming(0, {
            duration: 200,
          });
          contextX.value = 0;
        } else {
          const shouldOpen =
            event.velocityX < OPEN_VELOCITY_THRESHOLD ||
            translateX.value < OPEN_THRESHOLD;

          if (shouldOpen) {
            translateX.value = withTiming(-TOTAL_BUTTONS_WIDTH, {
              duration: 200,
            });
            contextX.value = -TOTAL_BUTTONS_WIDTH;
          } else {
            translateX.value = withTiming(0, {
              duration: 200,
            });
            contextX.value = 0;
          }
        }
      } else {
        if (event.velocityX >= CLOSE_VELOCITY_THRESHOLD) {
          translateX.value = withTiming(0, {
            duration: 200,
          });
          contextX.value = 0;
        } else {
          translateX.value = withTiming(-TOTAL_BUTTONS_WIDTH, {
            duration: 200,
          });
          contextX.value = -TOTAL_BUTTONS_WIDTH;
        }
      }
    });

  const handlePinChat = useCallback(() => {
    // TODO: Implement pin
    console.log('Pin chat');
  }, []);

  const messagesData: any = useMemo(() => {
    return realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${chatData?._id}"`);
  }, [chatData, realm]);

  const lastMessage =
    messagesData?.[messagesData.length - 1]?.didCommMessage?.body?.textMessage;

  const messagesFilteredByStatusAndFrom = useMemo(() => {
    return messagesData.filtered(
      `status != "read" && didCommMessage.from != "${chatData?.members?.[0]?.myDid}"`,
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

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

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

  return (
    <View style={styles.containerOuter}>
      <RightActions
        setChatIdToDelete={setChatIdToDelete}
        handlePinChat={handlePinChat}
      />
      <GestureDetector gesture={panGesture}>
        <ReanimatedPressable
          style={[styles.pressableContainer, animatedStyle]}
          onPress={handleNavigateToChat}>
          <View
            style={[
              styles.containerChat,
              chatData?.isNew && styles.containerNewChat,
            ]}>
            <View style={styles.imageContainer}>
              <Avatar
                avatar={chatData?.members?.[0]?.avatar}
                displayName={chatData?.members?.[0]?.displayName}
                variant={'h4'}
              />
            </View>
            <Spacer distance={'h5'} />
            <View style={styles.textContainer}>
              <CustomText
                variant={'h4'}
                color={colors.black}
                text={chatData?.members?.[0]?.displayName}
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
        </ReanimatedPressable>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  containerOuter: {
    position: 'relative',
  },
  pressableContainer: {
    backgroundColor: 'white',
    paddingHorizontal: normalizeSize(30),
    paddingVertical: normalizeSize(10),
    alignItems: 'center',
    zIndex: 1,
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
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    width: TOTAL_BUTTONS_WIDTH,
  },
  pinButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: BUTTON_WIDTH,
    height: '100%',
    backgroundColor: colors.orange,
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    width: BUTTON_WIDTH,
    height: '100%',
    backgroundColor: colors.red,
  },
});

export default ChatCard;
