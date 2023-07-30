import React, { useEffect, useState, useLayoutEffect } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import MyBalloon from '~components/MyBalloon';
import TheirBalloon from '~components/TheirBalloon';
import normalizeSize from '~utils/normalizeSize';
import { useRoute, useNavigation } from '@react-navigation/native';
import { ChatHeader } from '~containers/navigation/components/headers';

const MessagesList: React.FC<any> = ({ data }) => {
  const [messages, setMessages] = useState<any>([]);
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const chatId = route.params?.chatId;

  useLayoutEffect(() => {
    const personData =
      messages?.[0]?.recipient === 'me'
        ? messages?.[0]?.sender
        : messages?.[0]?.recipient;

    navigation.setOptions({
      header: () => (
        <ChatHeader
          avatar={personData?.avatar}
          title={`${personData?.firstName} ${personData?.lastName}`}
        />
      ),
    });
  }, [messages, navigation]);

  useEffect(() => {
    const chat = data.find((c: any) => c.id === chatId);
    if (chat && chat.messages) {
      setMessages(chat.messages);
    }
  }, [data, chatId]);

  const renderBalloon = ({ item }: any) => {
    if (item.sender === 'me') {
      return <MyBalloon message={item.text} messageTime={item.timestamp} />;
    }
    return <TheirBalloon message={item.text} messageTime={item.timestamp} />;
  };

  const HeaderComponent = () => {
    const personData =
      messages?.[0]?.recipient === 'me'
        ? messages?.[0]?.sender
        : messages?.[0]?.recipient;

    return <ChatHeaderComponent {...personData} />;
  };

  return (
    <FlashList
      ListFooterComponent={HeaderComponent}
      inverted
      estimatedItemSize={normalizeSize(86)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={messages}
      renderItem={renderBalloon}
      keyExtractor={(item, index) => index.toString()}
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
