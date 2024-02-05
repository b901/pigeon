import React, { createContext, useContext, useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const initialState = {
  chats: [],
  groups: [],
  selectChatById: (_chatId: string) => {},
  chatMessages: [],
};

const ChatsAndGroupsContext = createContext<any>(initialState);

const ChatsAndGroupsProvider: React.FC<any> = ({ children }) => {
  const { wallet, walletReady } = useWallet();
  const [chats, setChats] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [chatMessages, setChatMessages] = useState<any[]>([]);

  const onWalletChatsChange = (objects: any, _changes: any) => {
    setChats([...objects]);
  };

  const onWalletChatMessagesChange = (objects: any, _changes: any) => {
    setChatMessages([...objects]);
  };

  const onWalletGroupsChange = (objects: any, _changes: any) => {
    setGroups([...objects]);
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
        chatWalletObjects.addListener(onWalletChatsChange);
        chatMessagesWalletObjects.addListener(onWalletChatMessagesChange);
      } catch (error) {
        console.log(
          `An exception was thrown within the wallet onChange listener: ${error}`,
        );
      }

      return () => {
        chatWalletObjects.removeListener(onWalletChatsChange);
        chatMessagesWalletObjects.removeListener(onWalletChatMessagesChange);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return (
    <ChatsAndGroupsContext.Provider
      value={{ chats, groups, selectChatById, chatMessages }}>
      {children}
    </ChatsAndGroupsContext.Provider>
  );
};

export const useChatsAndGroups = () => useContext(ChatsAndGroupsContext);

export default ChatsAndGroupsProvider;
