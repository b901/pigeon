import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useLayoutEffect,
} from 'react';
import {
  StyleSheet,
  ActivityIndicator,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { usePushNotifications } from '~providers/PushNotificationsProvider';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import Balloon from '~components/Balloon';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useIsFocused } from '@react-navigation/native';
import { colors } from '~constants/colors';
import ImageViewModal from '~components/ImageViewModal';

type MessagesListProps = {
  chatMember: any;
  audioRecorderPlayer: any;
  selectMessages: any;
  selectedMessages: any;
  chatId: string;
  setRepliedToMessage: (
    message: {
      repliedToMessageId: string;
      textMessage: string;
      chatMember: string;
    } | null,
  ) => void;
};

const MessagesList: React.FC<MessagesListProps> = ({
  chatMember,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  chatId,
  setRepliedToMessage,
}) => {
  const [messageIdToOpenReactionBox, setMessageIdToOpenReactionBox] =
    useState('');
  const [highlightedMessageId, setHighlightedMessageId] = useState<
    string | null
  >(null);
  const [scrollToIndex, setScrollToIndex] = useState<number | null>(null);
  const messagesListRef = useRef<FlashList<any>>(null);
  const realm = useRealm();
  const { arrivedMessageRendered } = usePushNotifications();
  const {
    chatMessages,
    isFetching,
    fetchPaginatedMessages,
    initializeChatMessages,
    reset,
    findMessage,
  } = useChatsAndGroups();
  const [imagesToOpenInViewModal, setImagesToOpenInViewModal] = useState<
    { uri: string }[]
  >([]);
  const [isImageViewModalVisible, setIsImageViewModalVisible] = useState(false);
  const isFocused = useIsFocused();

  const handleFetchPaginatedMessages = useCallback(() => {
    fetchPaginatedMessages(chatId);
  }, [fetchPaginatedMessages, chatId]);

  useEffect(() => {
    try {
      const messages = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatId}"`)
        .sorted('didCommMessage.created_time', true); // Latest to oldest

      const latestMessages = messages?.slice(0, 20);

      initializeChatMessages([...latestMessages]);
    } catch (error) {
      console.log(error);
    }
  }, [chatId, realm, initializeChatMessages]);

  useEffect(() => {
    if (isFocused) {
      reset();
    }
  }, [isFocused, reset]);

  const scrollToMessage = useCallback(
    async (messageId: string) => {
      try {
        const result = await findMessage(chatId, messageId);
        if (result) {
          setScrollToIndex(result.index);
          setHighlightedMessageId(messageId);

          const ensureMessageRendered = (retryCount = 0) => {
            if (balloonHeightCache.current[messageId] || retryCount > 10) {
              return;
            } else {
              // Retry scrolling to the index after a short delay
              setTimeout(() => {
                messagesListRef.current?.scrollToIndex({
                  index: result.index,
                  animated: false,
                  viewPosition: 0.5,
                });
                ensureMessageRendered(retryCount + 1);
              }, 100);
            }
          };

          ensureMessageRendered();
        }
      } catch (error) {
        console.error('Error finding message:', error);
      }
    },
    [findMessage, chatId],
  );

  // Height cache to optimize performance
  const balloonHeightCache = useRef<{ [key: string]: number }>({});

  useLayoutEffect(() => {
    if (scrollToIndex !== null && messagesListRef.current) {
      messagesListRef.current.scrollToIndex({
        index: scrollToIndex,
        animated: false,
        viewPosition: 0.5,
      });
      setScrollToIndex(null);
    }
  }, [scrollToIndex]);

  useEffect(() => {
    if (highlightedMessageId !== null) {
      const timer = setTimeout(() => {
        setHighlightedMessageId(null);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, [highlightedMessageId]);

  const handleBalloonLayout = useCallback(
    (messageId: string, height: number) => {
      balloonHeightCache.current[messageId] = height;
    },
    [],
  );

  const overrideItemLayout = useCallback((layout: any, item: any) => {
    if (balloonHeightCache.current[item._id]) {
      layout.size = balloonHeightCache.current[item._id];
    } else {
      // Fallback size if we don't have a cached height
      layout.size = normalizeSize(100);
    }
  }, []);

  const handleOpenImageViewModal = useCallback((images: { uri: string }[]) => {
    setImagesToOpenInViewModal(images);
    setIsImageViewModalVisible(true);
  }, []);

  const handleCloseImageViewModal = useCallback(() => {
    setIsImageViewModalVisible(false);
  }, []);

  const renderBalloon = useCallback(
    ({ item }: { item: any }) => {
      arrivedMessageRendered.current = true;

      const onLayout = (height: number) =>
        handleBalloonLayout(item._id, height);

      return (
        <Balloon
          setMessageIdToOpenReactionBox={setMessageIdToOpenReactionBox}
          messageIdToOpenReactionBox={messageIdToOpenReactionBox}
          shouldOpenReactionBox={messageIdToOpenReactionBox === item._id}
          scrollToMessage={scrollToMessage}
          setRepliedToMessage={setRepliedToMessage}
          message={item}
          shouldHighlight={highlightedMessageId === item._id}
          isMyBalloon={chatMember?.myDid === item.didCommMessage.from}
          chatMember={chatMember}
          audioRecorderPlayer={audioRecorderPlayer}
          selectMessages={selectMessages}
          selectedMessages={selectedMessages}
          onLayout={onLayout}
          handleOpenImageViewModal={handleOpenImageViewModal}
        />
      );
    },
    [
      audioRecorderPlayer,
      chatMember,
      selectMessages,
      selectedMessages,
      arrivedMessageRendered,
      setRepliedToMessage,
      scrollToMessage,
      highlightedMessageId,
      handleBalloonLayout,
      messageIdToOpenReactionBox,
      handleOpenImageViewModal,
    ],
  );

  const ChatFooterComponent = useCallback(() => {
    if (isFetching) {
      return <ActivityIndicator size={'large'} color={colors.gray} />;
    }

    return null;
  }, [isFetching]);

  const handleCloseReactionBox = useCallback(() => {
    setMessageIdToOpenReactionBox('');
  }, []);

  const validMessages = chatMessages.filter((msg: any) => msg.isValid());

  return (
    <>
      <TouchableWithoutFeedback onPress={handleCloseReactionBox}>
        <View style={styles.container}>
          <FlashList
            ref={messagesListRef}
            overrideItemLayout={overrideItemLayout}
            ListFooterComponent={ChatHeaderComponent}
            ListHeaderComponent={ChatFooterComponent}
            keyExtractor={(item: any) => item._id}
            inverted
            refreshing={isFetching}
            onEndReachedThreshold={0.01}
            onEndReached={handleFetchPaginatedMessages}
            estimatedItemSize={normalizeSize(100)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.contentContainer}
            data={validMessages}
            renderItem={renderBalloon}
            extraData={[
              selectedMessages.length,
              chatMember?.status,
              highlightedMessageId,
            ]}
          />
        </View>
      </TouchableWithoutFeedback>
      <ImageViewModal
        images={imagesToOpenInViewModal}
        visible={isImageViewModalVisible}
        handleClose={handleCloseImageViewModal}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingTop: normalizeSize(30),
    paddingBottom: normalizeSize(30),
  },
});

export default MessagesList;
