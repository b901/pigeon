import React, { useContext, useState } from 'react';

interface IScrolledContextProps {
  isScrolledUp: boolean;
  setScrolledUp: (value: boolean) => void;
}

const AnimationParamsHomeContext = React.createContext<IScrolledContextProps>({
  isScrolledUp: false,
  setScrolledUp: () => {},
});

const AnimationParamsHomeProvider: React.FC<any> = ({ children }) => {
  const [isScrolledUp, setScrolledUp] = useState(true);

  return (
    <AnimationParamsHomeContext.Provider
      value={{
        isScrolledUp,
        setScrolledUp,
      }}>
      {children}
    </AnimationParamsHomeContext.Provider>
  );
};

export const useAnimationHomeParams = () =>
  useContext(AnimationParamsHomeContext);

export default AnimationParamsHomeProvider;
