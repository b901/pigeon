import React, { useCallback, useLayoutEffect } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import MyBalloon from '~components/MyBalloon';
import TheirBalloon from '~components/TheirBalloon';
import normalizeSize from '~utils/normalizeSize';
import { useNavigation } from '@react-navigation/native';
import { ChatHeader } from '~containers/navigation/components/headers';

const MessagesList: React.FC<any> = ({ data, onEndReached }) => {
  const navigation = useNavigation<any>();

  const chatMembers = data?.members?.[0];
  const chatMessages = data?.messages;

  // TODO: Move this to the parent component (Chat.view.tsx)
  const memoizedHeader = useCallback(
    () => (
      <ChatHeader
        avatar={chatMembers?.avatar}
        title={`${chatMembers?.displayName}`}
      />
    ),
    [chatMembers],
  );

  // TODO: Move this to the parent component (Chat.view.tsx)
  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [memoizedHeader, navigation]);

  const renderContactDetails = () => {
    return <ChatHeaderComponent />;
  };

  const renderBalloon = ({ message }: any) => {
    // TODO: Fix this
    if (message?.sender === 'me') {
      return (
        <MyBalloon message={message.text} messageTime={message.timestamp} />
      );
    }
    return (
      <TheirBalloon message={message?.text} messageTime={message?.timestamp} />
    );
  };

  return (
    <FlashList
      ListFooterComponent={renderContactDetails()}
      inverted
      onEndReached={onEndReached}
      estimatedItemSize={normalizeSize(86)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={chatMessages}
      renderItem={renderBalloon}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingTop: normalizeSize(30),
  },
});

export default MessagesList;
