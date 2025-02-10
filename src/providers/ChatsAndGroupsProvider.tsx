import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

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

  const onChatsChange = useCallback((objects: any, changes: any) => {
    // Handle deletions first
    const deletedIds = new Set(changes.deletions);

    if (deletedIds) {
      setChats(currentChats => {
        return currentChats.filter(
          chat => chat.isValid() && !deletedIds.has(chat._id),
        );
      });
    }

    setChats([...objects]);
  }, []);

  const fetchPaginatedMessages = useCallback(
    (chatId: string) => {
      // if (isFetching || !hasMoreMessages) {
      //   return;
      // }
      //
      // setIsFetching(true);
      //
      // // Latest to oldest
      // const messages = realm
      //   .objects(REALM_SCHEMA_NAMES.MESSAGE)
      //   .filtered(`chatId == "${chatId}"`)
      //   .sorted('didCommMessage.created_time', true);
      //
      // const totalLoaded = chatMessages.length;
      // const totalMessages = messages.length;
      //
      // if (totalLoaded >= totalMessages) {
      //   setHasMoreMessages(false);
      //   setIsFetching(false);
      //   return;
      // }
      //
      // const startIndex = totalLoaded;
      // const endIndex = Math.min(totalLoaded + 20, totalMessages);
      //
      // const newMessages = messages.slice(startIndex, endIndex);
      //
      // // Append older messages
      // setChatMessages(currentMessages => [...currentMessages, ...newMessages]);
      //
      // setIsFetching(false);
    },
    [],
  );

  const onChatMessagesChange = useCallback((objects: any, changes: any) => {
    // Handle deletions first, per documentation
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
      // Latest to oldest
      // const messages = realm
      //   .objects(REALM_SCHEMA_NAMES.MESSAGE)
      //   .filtered(`chatId == "${chatId}"`)
      //   .sorted('didCommMessage.created_time', true);
      //
      // const messageIndexInAllMessages = messages.findIndex(
      //   msg => msg._id === messageId,
      // );
      //
      // if (messageIndexInAllMessages === -1) {
      //   // Message not found
      //   return null;
      // }
      //
      // const indexInChatMessages = chatMessages.findIndex(
      //   msg => msg._id === messageId,
      // );
      //
      // if (indexInChatMessages !== -1) {
      //   // Message is already loaded
      //   return {
      //     message: messages[messageIndexInAllMessages],
      //     index: indexInChatMessages,
      //   };
      // }
      //
      // // Load messages up to the target message
      // const messagesToLoad = messages.slice(
      //   chatMessages.length,
      //   messageIndexInAllMessages + 1,
      // );
      //
      // // Update chatMessages and find the new index
      // return new Promise(resolve => {
      //   setChatMessages(currentMessages => {
      //     const mergedMessages = [...currentMessages];
      //
      //     messagesToLoad.forEach(msg => {
      //       // Append older messages at the end
      //       mergedMessages.push(msg);
      //     });
      //
      //     const newIndexInChatMessages = mergedMessages.findIndex(
      //       msg => msg._id === messageId,
      //     );
      //
      //     resolve({
      //       message: messages[messageIndexInAllMessages],
      //       index: newIndexInChatMessages,
      //     });
      //
      //     return mergedMessages;
      //   });
      // });
    },
    [],
  );

  useEffect(() => {
    // const chatWalletObjects = realm.objects(REALM_SCHEMA_NAMES.CHAT);
    // const chatMessagesWalletObjects = realm.objects(REALM_SCHEMA_NAMES.MESSAGE);
    //
    // try {
    //   chatWalletObjects.addListener(onChatsChange);
    //   chatMessagesWalletObjects.addListener(onChatMessagesChange);
    // } catch (error) {
    //   console.log(
    //     `An exception was thrown within the wallet onChange listener: ${error}`,
    //   );
    // }
    //
    // return () => {
    //   chatWalletObjects.removeListener(onChatsChange);
    //   chatMessagesWalletObjects.removeListener(onChatMessagesChange);
    // };
  }, []);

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
