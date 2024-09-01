import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
} from 'react';
import {
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  Linking,
  View,
} from 'react-native';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import {
  useIsFocused,
  useNavigation,
  useRoute,
} from '@react-navigation/native';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { ChatHeader } from '~containers/navigation/components/headers';
import { useRealm } from '@realm/react';
import IconButton from '~components/IconButton';
import {
  HeaderReply,
  HeaderCopy,
  HeaderForward,
  HeaderEdit,
  HeaderPin,
  HeaderDelete,
  Close,
} from '~assets/icons';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

type OptionsHeaderProps = {
  chatMember: {
    avatar: string;
    displayName: string;
  } | null;
  canBePinned: boolean;
  canBeEdited: boolean;
  canBeCopied: boolean;
  canBeRepliedTo: boolean;
  shouldShowOptions: boolean;
};

const OptionsHeader = ({
  chatMember,
  canBeRepliedTo,
  canBePinned,
  canBeEdited,
  canBeCopied,
  shouldShowOptions,
}: OptionsHeaderProps) => {
  return (
    <>
      <ChatHeader avatar={chatMember?.avatar} title={chatMember?.displayName} />
      {shouldShowOptions && (
        <View style={styles.optionsContainer}>
          <View style={styles.optionsActionButtonsContainer}>
            {canBeRepliedTo && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderReply}
                onPress={() => {}}
              />
            )}
            {canBeCopied && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderCopy}
                onPress={() => {}}
              />
            )}
            <IconButton
              style={styles.optionsButton}
              icon={HeaderForward}
              onPress={() => {}}
            />
            {canBeEdited && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderEdit}
                onPress={() => {}}
              />
            )}
            {canBePinned && (
              <IconButton
                style={styles.optionsButton}
                icon={HeaderPin}
                onPress={() => {}}
              />
            )}
            <IconButton
              style={styles.optionsButton}
              icon={HeaderDelete}
              onPress={() => {}}
            />
          </View>
          <IconButton icon={Close} onPress={() => {}} />
        </View>
      )}
    </>
  );
};

const audioRecorderPlayer = new AudioRecorderPlayer();

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const navigation = useNavigation();
  const { params } = useRoute<any>();
  const {
    selectChatById,
    chatMessages,
    fetchPaginatedMessages,
    initializeChatMessages,
    isFetching,
    reset,
  } = useChatsAndGroups();
  const [chatMember, setChatMember] = useState<any>(null);
  const [selectedMessages, setSelectedMessages] = useState<Array<any>>([]);
  const isFocused = useIsFocused();

  const chatData = selectChatById(params?.chatId);

  useEffect(() => {
    const member = realm
      .objects(REALM_SCHEMA_NAMES.CONTACT)
      .filtered(`_id == "${chatData?.members[0]}"`)[0];

    setChatMember(member);
  }, [chatData, realm]);

  const handleFetchPaginatedMessages = useCallback(() => {
    fetchPaginatedMessages(params?.chatId);
  }, [fetchPaginatedMessages, params?.chatId]);

  const selectMessages = useCallback((newMessage: any) => {
    setSelectedMessages(prevMessages => {
      const index = prevMessages.findIndex(msg => msg._id === newMessage._id);
      if (index > -1) {
        return prevMessages.filter(msg => msg._id !== newMessage._id);
      } else {
        return [...prevMessages, newMessage];
      }
    });
  }, []);

  const memoizedHeader = useCallback(() => {
    return (
      <OptionsHeader
        chatMember={chatMember}
        canBeCopied={selectedMessages.length === 1}
        canBeRepliedTo={selectedMessages.length === 1}
        canBeEdited={
          selectedMessages.length === 1 && selectedMessages[0].canBeEdited
        }
        canBePinned={selectedMessages.length === 1}
        shouldShowOptions={selectedMessages.length > 0}
      />
    );
  }, [chatMember, selectedMessages]);

  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [memoizedHeader, navigation]);

  useEffect(() => {
    if (isFocused) {
      reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  useEffect(() => {
    const messages = realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${params?.chatId}"`);

    const totalMessages = messages.length;
    const startIndex = Math.max(totalMessages - 20, 0);
    const latestMessages = messages.slice(startIndex, totalMessages).reverse();

    initializeChatMessages([...latestMessages]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.chatId, realm]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={normalizeSize(
        selectedMessages.length > 0 ? 190 : 140,
      )}>
      <MessagesList
        messages={chatMessages}
        chatMember={chatMember}
        onEndReached={handleFetchPaginatedMessages}
        isFetching={isFetching}
        audioRecorderPlayer={audioRecorderPlayer}
        selectMessages={selectMessages}
        selectedMessages={selectedMessages}
        selectedMessagesLength={selectedMessages.length}
      />
      <SendMessageFooter
        audioRecorderPlayer={audioRecorderPlayer}
        chatMember={chatMember}
        chatId={params?.chatId}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
  optionsContainer: {
    height: normalizeSize(50),
    width: '100%',
    backgroundColor: colors.gray,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: normalizeSize(24),
  },
  optionsActionButtonsContainer: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionsButton: {
    marginRight: normalizeSize(20),
  },
});

export default ChatView;
