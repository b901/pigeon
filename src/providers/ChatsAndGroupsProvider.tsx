import React, { createContext, useContext, useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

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
  const { wallet, walletReady, walletRead } = useWallet();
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
    if (!walletReady || isFetching || !hasMoreMessages) {
      return;
    }

    setIsFetching(true);

    const newMessages = walletRead({
      schema: REALM_SCHEMA_NAMES.MESSAGE,
      filtered: `chatId == "${chatId}"`,
      currentPage,
      pageSize: 20,
    });

    if (newMessages.length === 0) {
      setHasMoreMessages(false);
    } else {
      const reversedMessages = newMessages.reverse();
      setChatMessages(currentMessages => [
        ...currentMessages,
        ...reversedMessages,
      ]);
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
    if (walletReady) {
      const chatWalletObjects = wallet.objects(REALM_SCHEMA_NAMES.CHAT);
      const chatMessagesWalletObjects = wallet.objects(
        REALM_SCHEMA_NAMES.MESSAGE,
      );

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
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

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
