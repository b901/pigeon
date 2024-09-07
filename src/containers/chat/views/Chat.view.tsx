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
  BlueWarning,
} from '~assets/icons';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import {
  deleteMessages,
  deleteMessagesForMe,
} from '~utils/cryptographyHelpers';
import PopUpModal from '~/components/PopUpModal';
import { sleep } from '~/utils/asyncFunctions';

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
  openDeletionModal: () => void;
};

const OptionsHeader = ({
  chatMember,
  canBeRepliedTo,
  canBePinned,
  canBeEdited,
  canBeCopied,
  shouldShowOptions,
  openDeletionModal,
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
              onPress={openDeletionModal}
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
  const [deletionModalVisible, setDeletionModalVisible] = useState(false);
  const [deletionForMeLoading, setDeletionForMeLoading] = useState(false);
  const [deletionForEveryoneLoading, setDeletionForEveryoneLoading] =
    useState(false);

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

  const toggleDeletionModal = useCallback(() => {
    setDeletionModalVisible(!deletionModalVisible);
  }, [deletionModalVisible]);

  const handleDeleteMessagesForEveryone = useCallback(async () => {
    if (selectedMessages.length) {
      const selectedIds = selectedMessages.map(msg => msg._id);
      setDeletionForEveryoneLoading(true);
      await sleep(500);
      setSelectedMessages([]);
      await deleteMessages(
        realm,
        socketSendMessage,
        chatMember.myDid,
        chatMember.theirDid,
        selectedIds,
      );
      setDeletionForEveryoneLoading(false);
      toggleDeletionModal();
    }
  }, [
    realm,
    selectedMessages,
    chatMember,
    socketSendMessage,
    toggleDeletionModal,
  ]);

  const handleDeleteMessagesForMe = useCallback(async () => {
    if (selectedMessages.length) {
      const selectedIds = selectedMessages.map(msg => msg._id);
      setDeletionForMeLoading(true);
      await sleep(500); // TODO: We are simulating loading to prevent race conditions. Realm has an issue with deletion in combination with VirtualizedLists: https://github.com/realm/realm-js/issues/6872
      setSelectedMessages([]);
      deleteMessagesForMe(realm, selectedIds);
      setDeletionForMeLoading(false);
      toggleDeletionModal();
    }
  }, [realm, selectedMessages, toggleDeletionModal]);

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
        openDeletionModal={toggleDeletionModal}
      />
    );
  }, [chatMember, selectedMessages, toggleDeletionModal]);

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
      <PopUpModal
        isVisible={deletionModalVisible}
        onClose={toggleDeletionModal}
        title={'Are you sure you want to delete selected messages?'}
        icon={BlueWarning}
        primaryAction={handleDeleteMessagesForEveryone}
        primaryActionText={'Delete for everyone'}
        secondaryAction={handleDeleteMessagesForMe}
        secondaryActionText={'Delete for me'}
        primaryLoading={deletionForEveryoneLoading}
        secondaryLoading={deletionForMeLoading}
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
