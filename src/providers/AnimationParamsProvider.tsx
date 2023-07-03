import React, { useContext, useState } from 'react';

interface IScrolledContextProps {
  isScrolledUp: boolean;
  setScrolledUp: (value: boolean) => void;
}

const AnimationParamsContext = React.createContext<IScrolledContextProps>({
  isScrolledUp: false,
  setScrolledUp: () => {},
});

const AnimationParamsProvider: React.FC<any> = ({ children }) => {
  const [isScrolledUp, setScrolledUp] = useState(true);

  return (
    <AnimationParamsContext.Provider
      value={{
        isScrolledUp,
        setScrolledUp,
      }}>
      {children}
    </AnimationParamsContext.Provider>
  );
};

export const useAnimationParams = () => useContext(AnimationParamsContext);

export default AnimationParamsProvider;
