import React, { createContext, useContext, useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { ASYNC_STORAGE_KEYS, REALM_SCHEMA_NAMES } from '~constants/keys';

const ProfileContext = createContext<any>(null);

interface IProfile {
  _id: string;
  displayName: string;
  avatar: string;
}

const initialProfile = {
  _id: '',
  displayName: '',
  avatar: '',
};

const ProfileProvider = ({ children }: any) => {
  const { walletWrite, walletRead, walletReady } = useWallet();
  const { setData } = useAsyncStorage();
  const [profile, setProfile] = React.useState<IProfile>(initialProfile);

  const createProfile = async (newProfile: IProfile) => {
    setProfile(newProfile);
  };

  useEffect(() => {
    const initProfile = async () => {
      if (walletReady) {
        const profileFromWallet = await walletRead({
          schema: REALM_SCHEMA_NAMES.PROFILE,
        });

        if (profileFromWallet) {
          setProfile(profileFromWallet);
        } else {
          await walletWrite(REALM_SCHEMA_NAMES.PROFILE, profile);
          await setData(ASYNC_STORAGE_KEYS.PROFILE, profile);
        }
      }
    };

    initProfile();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return (
    <ProfileContext.Provider value={{ profile, createProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);

export default ProfileProvider;
