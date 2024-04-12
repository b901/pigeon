import React, { createContext, useContext, useEffect, useState } from 'react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { useRealm } from '@realm/react';

const initialState = {
  chats: [],
  groups: [],
  selectChatById: (_chatId: string) => {},
  chatMessages: [],
  fetchPaginatedMessages: (_chatId: string, _currentPage: number) => {},
  reset: () => {},
};

const ChatsAndGroupsContext = createContext<any>(initialState);

const ChatsAndGroupsProvider: React.FC<any> = ({ children }) => {
  const realm = useRealm();
  const [chats, setChats] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFetching, setIsFetching] = useState(false);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);

  const reset = () => {
    setCurrentPage(1);
    setHasMoreMessages(true);
    setIsFetching(false);
  };

  const initializeChatMessages = (messages: any[]) => {
    setChatMessages(messages);
  };

  const onChatsChange = (objects: any, _changes: any) => {
    setChats([...objects]);
  };

  const fetchPaginatedMessages = (chatId: string) => {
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
  };

  const onChatMessagesChange = (objects: any, changes: any) => {
    setChatMessages(currentChatMessages => {
      const updatedChatMessages = [...currentChatMessages];

      const insertionIndex = changes.insertions[changes.insertions.length - 1];

      const newMessage = objects[insertionIndex];

      if (newMessage) {
        updatedChatMessages.unshift(newMessage);
      }

      return updatedChatMessages;
    });
  };

  const selectChatById = (chatId: string) => {
    return chats.find(chat => chat._id === chatId);
  };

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
  }, [realm]);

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
      }}>
      {children}
    </ChatsAndGroupsContext.Provider>
  );
};

export const useChatsAndGroups = () => useContext(ChatsAndGroupsContext);

export default ChatsAndGroupsProvider;
