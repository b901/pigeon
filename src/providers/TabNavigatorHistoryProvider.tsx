import React, { createContext, useContext, useState } from 'react';

type TabNavigatorHistoryContextType = {
  lastTabRouteName: string;
  setLastTabRouteName: React.Dispatch<React.SetStateAction<string>>;
  currentTopTabRouteName: string;
  setCurrentTopTabRouteName: React.Dispatch<React.SetStateAction<string>>;
};

const TabNavigatorHistoryContext =
  createContext<TabNavigatorHistoryContextType>({
    lastTabRouteName: '',
    setLastTabRouteName: () => {},
    currentTopTabRouteName: '',
    setCurrentTopTabRouteName: () => {},
  });

const TabNavigatorHistoryProvider: React.FC<React.PropsWithChildren<{}>> = ({
  children,
}) => {
  const [lastTabRouteName, setLastTabRouteName] = useState('');
  const [currentTopTabRouteName, setCurrentTopTabRouteName] = useState('');

  return (
    <TabNavigatorHistoryContext.Provider
      value={{
        lastTabRouteName,
        setLastTabRouteName,
        currentTopTabRouteName,
        setCurrentTopTabRouteName,
      }}>
      {children}
    </TabNavigatorHistoryContext.Provider>
  );
};

export default TabNavigatorHistoryProvider;

export const useTabNavigationHistory = () =>
  useContext(TabNavigatorHistoryContext);
