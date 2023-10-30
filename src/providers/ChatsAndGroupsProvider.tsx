import React, { createContext, useContext, useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

const initialState = {
  chats: [],
  groups: [],
};

const ChatsAndGroupsContext = createContext<any>(initialState);

const ChatsAndGroupsProvider: React.FC<any> = ({ children }) => {
  const { wallet, walletReady } = useWallet();
  const [chats, setChats] = useState<any>(null);
  const [groups, setGroups] = useState<any>(null);

  const onWalletChatsChange = (objects: any, _changes: any) => {
    setChats([...objects]);
  };

  const onWalletGroupsChange = (objects: any, _changes: any) => {
    setGroups([...objects]);
  };

  useEffect(() => {
    if (walletReady) {
      const chatWalletObjects = wallet.objects(REALM_SCHEMA_NAMES.CHAT);
      console.log(chatWalletObjects);

      try {
        chatWalletObjects.addListener(onWalletChatsChange);
      } catch (error) {
        console.log(
          `An exception was thrown within the wallet onChange listener: ${error}`,
        );
      }

      return () => chatWalletObjects.removeListener(onWalletChatsChange);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return (
    <ChatsAndGroupsContext.Provider value={{ chats, groups }}>
      {children}
    </ChatsAndGroupsContext.Provider>
  );
};

export const useChatsAndGroups = () => useContext(ChatsAndGroupsContext);

export default ChatsAndGroupsProvider;
