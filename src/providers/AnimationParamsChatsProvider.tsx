import React, { useContext, useState } from 'react';

interface IScrolledContextProps {
  isScrolledUp: boolean;
  setScrolledUp: (value: boolean) => void;
}

const AnimationParamsChatsContext = React.createContext<IScrolledContextProps>({
  isScrolledUp: false,
  setScrolledUp: () => {},
});

const AnimationParamsChatsProvider: React.FC<any> = ({ children }) => {
  const [isScrolledUp, setScrolledUp] = useState(true);

  return (
    <AnimationParamsChatsContext.Provider
      value={{
        isScrolledUp,
        setScrolledUp,
      }}>
      {children}
    </AnimationParamsChatsContext.Provider>
  );
};

export const useAnimationChatsParams = () =>
  useContext(AnimationParamsChatsContext);

export default AnimationParamsChatsProvider;
