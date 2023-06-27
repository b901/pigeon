import React, { createContext, useContext, useState } from 'react';

const TabNavigatorHistoryContext = createContext<
  [string, React.Dispatch<React.SetStateAction<string>>]
>(['', () => {}]);

const TabNavigatorHistoryProvider: React.FC<any> = ({ children }) => {
  const lastTabRouteNameState = useState('');

  return (
    <TabNavigatorHistoryContext.Provider value={lastTabRouteNameState}>
      {children}
    </TabNavigatorHistoryContext.Provider>
  );
};

export default TabNavigatorHistoryProvider;

export const useTabNavigationHistory = () =>
  useContext(TabNavigatorHistoryContext);
