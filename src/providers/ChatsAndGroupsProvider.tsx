import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useRealm } from '@realm/react';

const initialState = {
  chats: [],
  groups: [],
  selectChatById: (_chatId: string) => {},
  chatMessages: [],
  fetchPaginatedMessages: (_chatId: string) => {},
  reset: () => {},
};

const ChatsAndGroupsContext = createContext<any>(initialState);

const ChatsAndGroupsProvider: React.FC<any> = ({ children }) => {
  const realm = useRealm();
  const [chats, setChats] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);

  const reset = useCallback(() => {
    setHasMoreMessages(true);
    setIsFetching(false);
  }, []);

  const initializeChatMessages = useCallback((messages: any[]) => {
    setChatMessages(messages);
  }, []);

  const onChatsChange = useCallback((objects: any, _changes: any) => {
    setChats([...objects]);
  }, []);

  const fetchPaginatedMessages = useCallback(
    (chatId: string) => {
      if (isFetching || !hasMoreMessages) {
        return;
      }

      setIsFetching(true);

      const messages = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatId}"`);

      const totalLoaded = chatMessages.length;
      const endIndex = Math.max(messages.length - totalLoaded, 0); // Where the current messages start
      const startIndex = Math.max(endIndex - 20, 0); // Fetch the next older 20 messages

      const newMessages = messages.slice(startIndex, endIndex).reverse(); // Reverse to maintain correct order in a reversed FlatList

      if (newMessages.length === 0) {
        setHasMoreMessages(false);
      } else {
        setChatMessages(currentMessages => [
          ...currentMessages,
          ...newMessages, // Append at the end (because FlatList is reversed, this is visually "prepending")
        ]);
      }

      setIsFetching(false);
    },
    [chatMessages.length, isFetching, hasMoreMessages, realm],
  );

  const onChatMessagesChange = useCallback((objects: any, changes: any) => {
    // Handle deletions
    const deletedIds = new Set(changes.deletions);
    if (deletedIds) {
      setChatMessages(currentChatMessages => {
        return currentChatMessages.filter(
          message => message.isValid() && !deletedIds.has(message._id),
        );
      });
    }

    // Handle insertions
    setChatMessages(currentChatMessages => {
      let updatedChatMessages = [...currentChatMessages];

      const insertionIndex = changes.insertions[changes.insertions.length - 1];

      const newMessage = objects[insertionIndex];

      if (newMessage) {
        updatedChatMessages.unshift(newMessage);
      }

      return updatedChatMessages;
    });
  }, []);

  const selectChatById = useCallback(
    (chatId: string) => {
      return chats.find(chat => chat._id === chatId);
    },
    [chats],
  );

  const findMessage = useCallback(
    async (chatId: string, messageId: string) => {
      const messages = realm
        .objects(REALM_SCHEMA_NAMES.MESSAGE)
        .filtered(`chatId == "${chatId}"`);

      const messageIndex = messages.findIndex(msg => msg._id === messageId);

      if (messageIndex === -1) {
        return null;
      }

      const totalMessages = messages.length;
      const totalLoaded = chatMessages.length;
      const startIndex = messageIndex;
      const endIndex = totalMessages - totalLoaded;

      if (startIndex >= endIndex) {
        return {
          message: messages[messageIndex],
          index: totalMessages - messageIndex - 1,
        };
      }

      const newMessages = messages.slice(startIndex, endIndex).reverse();

      if (newMessages.length > 0) {
        setChatMessages(currentMessages => [
          ...currentMessages,
          ...newMessages,
        ]);
      }

      return {
        message: messages[messageIndex],
        index: totalMessages - messageIndex - 1,
      };
    },
    [chatMessages.length, realm],
  );

  useEffect(() => {
    const chatWalletObjects = realm.objects(REALM_SCHEMA_NAMES.CHAT);
    const chatMessagesWalletObjects = realm.objects(REALM_SCHEMA_NAMES.MESSAGE);

    try {
      chatWalletObjects.addListener(onChatsChange);
      chatMessagesWalletObjects.addListener(onChatMessagesChange);
    } catch (error) {
      console.log(
        `An exception was thrown within the wallet onChange listener: ${error}`,
      );
    }

    return () => {
      chatWalletObjects.removeListener(onChatsChange);
      chatMessagesWalletObjects.removeListener(onChatMessagesChange);
    };
  }, [realm, onChatsChange, onChatMessagesChange]);

  return (
    <ChatsAndGroupsContext.Provider
      value={{
        chats,
        selectChatById,
        chatMessages,
        fetchPaginatedMessages,
        initializeChatMessages,
        isFetching,
        reset,
        findMessage,
      }}>
      {children}
    </ChatsAndGroupsContext.Provider>
  );
};

export const useChatsAndGroups = () => useContext(ChatsAndGroupsContext);

export default ChatsAndGroupsProvider;
