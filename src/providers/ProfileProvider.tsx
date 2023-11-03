import React, { createContext, useContext, useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { ASYNC_STORAGE_KEYS, REALM_SCHEMA_NAMES } from '~constants/keys';
import { useAuth } from '~providers/AuthProvider';
import { generateNewUUID } from '~utils/cryptographyHelpers';

const ProfileContext = createContext<any>(null);

interface IProfile {
  displayName: string;
  avatar: string;
}

const initialProfile = {
  displayName: '',
  avatar: '',
};
const ProfileProvider = ({ children }: any) => {
  const { walletWrite, walletRead, walletReady } = useWallet();
  const { authenticated } = useAuth();
  const { setData, getData } = useAsyncStorage();
  const [profile, setProfile] = React.useState<IProfile>(initialProfile);

  const createProfile = async (newProfile: IProfile) => {
    setProfile(newProfile);
  };

  useEffect(() => {
    const initProfile = async () => {
      if (!authenticated && !walletReady) {
        const profileFromAsyncStorage = await getData(
          ASYNC_STORAGE_KEYS.PROFILE,
        );

        if (profileFromAsyncStorage) {
          setProfile(profileFromAsyncStorage);
        }
        return;
      }

      if (walletReady) {
        const profileFromWallet = await walletRead({
          schema: REALM_SCHEMA_NAMES.PROFILE,
        });

        if (profileFromWallet.length !== 0) {
          setProfile(profileFromWallet[0]);
        } else {
          const profileForWallet = {
            ...profile,
            _id: generateNewUUID(),
          };
          await walletWrite(REALM_SCHEMA_NAMES.PROFILE, profileForWallet);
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
