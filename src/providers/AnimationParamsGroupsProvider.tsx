import React, { useContext, useState } from 'react';

interface IScrolledContextProps {
  isScrolledUp: boolean;
  setScrolledUp: (value: boolean) => void;
}

const AnimationParamsGroupsContext = React.createContext<IScrolledContextProps>(
  {
    isScrolledUp: false,
    setScrolledUp: () => {},
  },
);

const AnimationParamsGroupsProvider: React.FC<any> = ({ children }) => {
  const [isScrolledUp, setScrolledUp] = useState(true);

  return (
    <AnimationParamsGroupsContext.Provider
      value={{
        isScrolledUp,
        setScrolledUp,
      }}>
      {children}
    </AnimationParamsGroupsContext.Provider>
  );
};

export const useAnimationGroupsParams = () =>
  useContext(AnimationParamsGroupsContext);

export default AnimationParamsGroupsProvider;
