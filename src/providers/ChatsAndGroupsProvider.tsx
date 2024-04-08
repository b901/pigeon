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

    const offset = currentPage * 20;

    const newMessages = realm
      .objects(REALM_SCHEMA_NAMES.MESSAGE)
      .filtered(`chatId == "${chatId}"`)
      .slice(offset, offset + 20);

    if (newMessages.length === 0) {
      setHasMoreMessages(false);
    } else {
      // const reversedMessages = newMessages.reverse();
      setChatMessages(currentMessages => [...currentMessages, ...newMessages]);
      setCurrentPage(currentPage + 1);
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
