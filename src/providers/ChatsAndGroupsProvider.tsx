import React, { createContext, useContext, useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const initialState = {
  chats: [],
  groups: [],
  selectChatById: (_chatId: string) => {},
  chatMessages: [],
  fetchPaginatedMessages: (_chatId: string, _currentPage: number) => {},
};

const ChatsAndGroupsContext = createContext<any>(initialState);

const ChatsAndGroupsProvider: React.FC<any> = ({ children }) => {
  const { wallet, walletReady, walletRead } = useWallet();
  const [chats, setChats] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);

  const initializeChatMessages = (messages: any[]) => {
    setChatMessages(messages);
  };

  const handleNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const onChatsChange = (objects: any, _changes: any) => {
    setChats([...objects]);
  };

  const fetchPaginatedMessages = (chatId: string) => {
    if (walletReady) {
      const messages = walletRead({
        schema: REALM_SCHEMA_NAMES.MESSAGE,
        filtered: `chatId == "${chatId}"`,
        currentPage,
        pageSize: 20,
      });

      if (messages.length) {
        setChatMessages([...chatMessages, ...messages]);
        handleNextPage();
      }
    }
  };

  const onChatMessagesChange = (objects: any, changes: any) => {
    const index = changes.insertions[changes.insertions.length - 1];
    const insertedMessage = objects[index];

    if (insertedMessage) {
      setChatMessages([...chatMessages, insertedMessage]);
    }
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
      }}>
      {children}
    </ChatsAndGroupsContext.Provider>
  );
};

export const useChatsAndGroups = () => useContext(ChatsAndGroupsContext);

export default ChatsAndGroupsProvider;
