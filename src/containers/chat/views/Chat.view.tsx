import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
} from 'react';
import { StyleSheet, Platform, KeyboardAvoidingView, View } from 'react-native';
import SendMessageFooter from '~components/SendMessageFooter';
import MessagesList from '~components/MessagesList';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useNavigation, useRoute } from '@react-navigation/native';
import normalizeSize from '~utils/normalizeSize';
import { useChatsAndGroups } from '~providers/ChatsAndGroupsProvider';
import { ChatHeader } from '~containers/navigation/components/headers';
import { useRealm } from '@realm/react';
import IconButton from '~components/IconButton';
import { useSocket } from '~providers/SocketProvider';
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
import { deleteMessages } from '~utils/cryptographyHelpers';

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
  deleteMessages: () => void;
};

const OptionsHeader = ({
  chatMember,
  canBeRepliedTo,
  canBePinned,
  canBeEdited,
  canBeCopied,
  shouldShowOptions,
  deleteMessages,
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
              onPress={deleteMessages}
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
  const { socketSendMessage } = useSocket();
  const realm = useRealm();
  const navigation = useNavigation();
  const { params } = useRoute<any>();
  const { selectChatById } = useChatsAndGroups();
  const [chatMember, setChatMember] = useState<any>(null);
  const [selectedMessages, setSelectedMessages] = useState<Array<any>>([]);

  const chatData = selectChatById(params?.chatId);

  useEffect(() => {
    const member = realm
      .objects(REALM_SCHEMA_NAMES.CONTACT)
      .filtered(`_id == "${chatData?.members[0]}"`)[0];

    setChatMember(member);
  }, [chatData, realm]);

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

  const handleDeleteMessages = useCallback(async () => {
    if (selectedMessages.length) {
      const selectedIds = selectedMessages.map(msg => msg._id);
      setSelectedMessages([]);
      await deleteMessages(
        realm,
        socketSendMessage,
        chatMember.myDid,
        chatMember.theirDid,
        selectedIds,
      );
    }
  }, [realm, selectedMessages, chatMember, socketSendMessage]);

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
        deleteMessages={handleDeleteMessages}
      />
    );
  }, [chatMember, selectedMessages, handleDeleteMessages]);

  useLayoutEffect(() => {
    navigation.setOptions({
      header: memoizedHeader,
    });
  }, [memoizedHeader, navigation]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.select({ ios: 'padding', android: 'height' })}
      keyboardVerticalOffset={normalizeSize(
        selectedMessages.length > 0 ? 190 : 140,
      )}>
      <MessagesList
        chatMember={chatMember}
        chatId={params?.chatId}
        audioRecorderPlayer={audioRecorderPlayer}
        selectMessages={selectMessages}
        selectedMessages={selectedMessages}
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
