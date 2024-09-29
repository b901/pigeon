import React, {
  createContext,
  useState,
  useEffect,
  useCallback,
  useContext,
} from 'react';
import { Platform } from 'react-native';
import ShareMenu from 'react-native-share-menu';
import SCREENS from '~constants/screens';
import { useSession } from '~providers/SessionProvider';
import { navigate } from '~containers/navigation/utils/navigationHelpers';

interface SharedItem {
  data: string;
  mimeType: string;
  extraData?: any;
}

interface ShareData {
  data: string | string[];
  mimeType: string;
  extraData?: any;
}

interface ShareMenuContextType {
  sharedData: SharedItem[];
  handleReset: () => void;
}

const ShareMenuContext = createContext<ShareMenuContextType>({
  sharedData: [],
  handleReset: () => {},
});

const ShareMenuProvider = ({ children }: { children: React.ReactNode }) => {
  const { isValidSession } = useSession();
  const [sharedData, setSharedData] = useState<SharedItem[]>([]);

  const handleReset = useCallback(() => {
    setSharedData([]);
  }, []);

  const handleShare = useCallback((item?: ShareData) => {
    if (!item) {
      return;
    }

    let sharedItems: SharedItem[] = [];

    if (Platform.OS === 'ios') {
      if (Array.isArray(item.data)) {
        sharedItems = item.data.map((fileItem: any) => ({
          data: fileItem?.data ?? '',
          mimeType: fileItem?.mimeType ?? '',
          extraData: item.extraData ?? {},
        }));
      }
    } else {
      const mimeType = item.mimeType ?? '';
      if (Array.isArray(item.data)) {
        sharedItems = item.data.map((filePath: string) => ({
          data: filePath ?? '',
          mimeType,
          extraData: item.extraData ?? {},
        }));
      } else if (typeof item.data === 'string') {
        sharedItems = [
          {
            data: item.data,
            mimeType,
            extraData: item.extraData ?? {},
          },
        ];
      }
    }
    if (sharedItems.length > 0) {
      setSharedData(sharedItems);
    }
  }, []);

  useEffect(() => {
    if (sharedData.length > 0 && isValidSession) {
      navigate(SCREENS.SHARE);
    }
  }, [sharedData, isValidSession]);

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
    <ShareMenuContext.Provider value={{ sharedData, handleReset }}>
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
