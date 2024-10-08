import { useCallback } from 'react';
import { useTabNavigationHistory } from '~providers/TabNavigatorHistoryProvider';
import SCREENS from '~constants/screens';

const useTabStateChangeListener = () => {
  const { lastTabRouteName, setLastTabRouteName } = useTabNavigationHistory();

  const onTabStateChange = useCallback(
    (outerState: any) => {
      const innerState = outerState?.data?.state;
      const routeName =
        innerState.routes[innerState.index]?.name || SCREENS.HOME;
      setLastTabRouteName(routeName);
    },
    [setLastTabRouteName],
  );

  return {
    lastTabRouteName,
    onTabStateChange,
  };
};

export default useTabStateChangeListener;
