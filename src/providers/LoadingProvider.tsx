import React, { createContext, useContext } from 'react';

interface LoadingContextData {
  loading: boolean;
  setLoading: (loading: boolean) => void;
}

const LoadingContext = createContext<any>(null);

const LoadingProvider: React.FC<any> = ({ children }) => {
  const [loading, setLoading] = React.useState(false);

  return (
    <LoadingContext.Provider value={{ loading, setLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};

export const useLoading = () => useContext(LoadingContext);

export default LoadingProvider;
