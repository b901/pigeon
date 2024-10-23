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
import SCREENS from '~constants/screens';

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
  customGoBackHandler?: () => void;
  closeOptions: () => void;
};

const OptionsHeader = React.memo(
  ({
    chatMember,
    canBeRepliedTo,
    canBePinned,
    canBeEdited,
    canBeCopied,
    shouldShowOptions,
    openDeletionModal,
    customGoBackHandler,
    closeOptions,
  }: OptionsHeaderProps) => {
    return (
      <>
        <ChatHeader
          customGoBackHandler={customGoBackHandler}
          avatar={chatMember?.avatar}
          title={chatMember?.displayName}
        />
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
            <IconButton icon={Close} onPress={closeOptions} />
          </View>
        )}
      </>
    );
  },
);

const audioRecorderPlayer = new AudioRecorderPlayer();

const ChatView = () => {
  useChangeAndroidNavBarColor();
  const { socketSendMessage } = useSocket();
  const realm = useRealm();
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { selectChatById } = useChatsAndGroups();
  const [repliedToMessage, setRepliedToMessage] = useState<{
    repliedToMessageId: string;
    textMessage: string;
    chatMember: string;
  } | null>(null);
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
    try {
      if (selectedMessages.length) {
        const selectedIds = selectedMessages.map(msg => msg._id);
        setDeletionForEveryoneLoading(true);
        await deleteMessages(
          realm,
          socketSendMessage,
          chatMember?.myDid,
          chatMember?.theirDid,
          selectedIds,
        );
        setSelectedMessages([]);
      }
    } catch (error) {
      console.log(error);
    } finally {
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

  const handleDeleteMessagesForMe = useCallback(() => {
    if (selectedMessages.length) {
      try {
        const selectedIds = selectedMessages.map(msg => msg._id);
        setDeletionForMeLoading(true);
        deleteMessagesForMe(realm, selectedIds);
        setSelectedMessages([]);
      } catch (error) {
        console.log(error);
      } finally {
        setDeletionForMeLoading(false);
        toggleDeletionModal();
      }
    }
  }, [realm, selectedMessages, toggleDeletionModal]);

  const handleCloseOptions = useCallback(() => {
    setSelectedMessages([]);
  }, []);

  const memoizedHeader = useCallback(() => {
    return (
      <OptionsHeader
        customGoBackHandler={
          params.fromShareMenu
            ? () => navigation.navigate(SCREENS.HOME)
            : undefined
        }
        chatMember={chatMember}
        canBeCopied={selectedMessages.length === 1}
        canBeRepliedTo={selectedMessages.length === 1}
        canBeEdited={
          selectedMessages.length === 1 && selectedMessages[0].canBeEdited
        }
        canBePinned={selectedMessages.length === 1}
        shouldShowOptions={selectedMessages.length > 0}
        openDeletionModal={toggleDeletionModal}
        closeOptions={handleCloseOptions}
      />
    );
  }, [
    chatMember,
    selectedMessages,
    toggleDeletionModal,
    params.fromShareMenu,
    navigation,
    handleCloseOptions,
  ]);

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
        selectedMessages.length > 0
          ? normalizeSize(170)
          : Platform.OS === 'ios'
          ? normalizeSize(120)
          : normalizeSize(130),
      )}>
      <MessagesList
        setRepliedToMessage={setRepliedToMessage}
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
        repliedToMessage={repliedToMessage}
        setRepliedToMessage={setRepliedToMessage}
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
