import React, { useCallback, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import ChatHeaderComponent from '~components/ChatHeaderComponent';
import Balloon from '~components/Balloon.tsx';
import normalizeSize from '~utils/normalizeSize';

const MessagesList: React.FC<any> = ({
  messages,
  chatMember,
  onEndReached,
  isFetching,
  audioRecorderPlayer,
}) => {
  const [activeAudioRecording, setActiveAudioRecording] = useState<
    string | null
  >(null);
  const [audioPaused, setAudioPaused] = useState<boolean | undefined>();

  useEffect(() => {
    console.log(activeAudioRecording);
  }, [activeAudioRecording]);

  const renderBalloon = useCallback(
    ({ item }: any) => {
      return (
        <Balloon
          message={item.didCommMessage.body.textMessage}
          messageTime={item.didCommMessage.created_time}
          attachments={item.didCommMessage.attachments}
          isMyBalloon={chatMember?.myDid === item.didCommMessage.from}
          audioRecorderPlayer={audioRecorderPlayer}
          activeAudioRecording={activeAudioRecording}
          setActiveAudioRecording={setActiveAudioRecording}
          audioPaused={audioPaused}
          setAudioPaused={setAudioPaused}
        />
      );
    },
    [activeAudioRecording, audioPaused, audioRecorderPlayer, chatMember?.myDid],
  );

  return (
    <FlashList
      ListFooterComponent={ChatHeaderComponent}
      keyExtractor={(item: any) => item?.didCommMessage.id}
      inverted
      refreshing={isFetching}
      onEndReachedThreshold={0.01}
      onEndReached={onEndReached}
      estimatedItemSize={normalizeSize(86)}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
      data={messages}
      renderItem={renderBalloon}
    />
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: normalizeSize(30),
    paddingTop: normalizeSize(30),
    paddingBottom: normalizeSize(30),
  },
});

export default MessagesList;
