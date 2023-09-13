import React, { createContext, useContext } from 'react';

interface ErrorContextData {
  error: string;
  setError: (error: string) => void;
}

const ErrorContext = createContext<any>(null);

const ErrorProvider: React.FC<any> = ({ children }) => {
  const [error, setError] = React.useState<any>('');

  return (
    <ErrorContext.Provider value={{ error, setError }}>
      {children}
    </ErrorContext.Provider>
  );
};

export const useError = () => useContext(ErrorContext);

export default ErrorProvider;
