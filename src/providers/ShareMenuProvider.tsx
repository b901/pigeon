import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useContext,
} from 'react';
import ShareMenu from 'react-native-share-menu';
import SCREENS from '~constants/screens';
import { useSession } from '~providers/SessionProvider';
import { navigate } from '~containers/navigation/utils/navigationHelpers';

const ShareMenuContext = createContext({
  sharedData: '',
  sharedMimeType: '',
  sharedExtraData: null,
  handleReset: () => {},
});

const ShareMenuProvider = ({ children }: any) => {
  const { isValidSession } = useSession();
  const [sharedData, setSharedData] = useState('');
  const [sharedMimeType, setSharedMimeType] = useState('');
  const [sharedExtraData, setSharedExtraData] = useState(null);

  console.log('sharedData', sharedData);
  console.log('sharedMimeType', sharedMimeType);
  console.log('sharedExtraData', sharedExtraData);

  const handleReset = useCallback(() => {
    setSharedData('');
    setSharedMimeType('');
    setSharedExtraData(null);
  }, []);

  const handleShare = useCallback((item: any) => {
    if (!item) {
      return;
    }

    const { mimeType, data, extraData } = item;

    setSharedData(data);
    setSharedExtraData(extraData);
    setSharedMimeType(mimeType);
  }, []);

  useEffect(() => {
    if (sharedData && sharedMimeType && isValidSession) {
      navigate(SCREENS.SHARE);
    }
  }, [sharedData, sharedMimeType, isValidSession]);

  useEffect(() => {
    ShareMenu.getInitialShare(handleShare);
  }, [handleShare]);

  useEffect(() => {
    const listener = ShareMenu.addNewShareListener(handleShare);

    return () => {
      listener.remove();
    };
  }, [handleShare]);

  return (
    <ShareMenuContext.Provider
      value={{ sharedData, sharedMimeType, sharedExtraData, handleReset }}>
      {children}
    </ShareMenuContext.Provider>
  );
};

export const useShareMenu = () => {
  const context = useContext(ShareMenuContext);
  if (context === undefined) {
    throw new Error('useShareMenu must be used within a ShareMenuProvider');
  }
  return context;
};

export default ShareMenuProvider;
