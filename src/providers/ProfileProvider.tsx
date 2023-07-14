import React, { createContext, useContext, useEffect } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { useAuth } from '~providers/AuthProvider';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { ASYNC_STORAGE_KEYS, REALM_SCHEMA_NAMES } from '~constants/keys';

const ProfileContext = createContext<any>(null);

interface IProfile {
  _id: string;
  firstName: string;
  lastName: string;
  avatar: string;
}

const initialProfile = {
  _id: '',
  firstName: '',
  lastName: '',
  avatar: '',
};

const ProfileProvider = ({ children }: any) => {
  const { walletWrite } = useWallet();
  const { setUpCompleted } = useAuth();
  const { getData, setData } = useAsyncStorage();
  const [profile, setProfile] = React.useState<IProfile>(initialProfile);

  const updateProfile = async (updatedProfile: IProfile) => {
    await setData(ASYNC_STORAGE_KEYS.PROFILE, updatedProfile);
    await walletWrite(REALM_SCHEMA_NAMES.USER, updatedProfile);
    setProfile(updatedProfile);
  };

  const createProfile = async (newProfile: IProfile) => {
    await setData(ASYNC_STORAGE_KEYS.PROFILE, newProfile);
    setProfile(newProfile);
  };

  useEffect(() => {
    const saveProfileToWallet = async () => {
      const profileCreatedAfterSetup = await getData(
        ASYNC_STORAGE_KEYS.PROFILE_CREATED_AFTER_SETUP,
      );

      if (
        setUpCompleted &&
        walletWrite &&
        profile &&
        !profileCreatedAfterSetup
      ) {
        await walletWrite(REALM_SCHEMA_NAMES.USER, profile);
        await setData(ASYNC_STORAGE_KEYS.PROFILE_CREATED_AFTER_SETUP, true);
      }
    };

    saveProfileToWallet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setUpCompleted, walletWrite, profile]);

  useEffect(() => {
    const initializeProfile = async () => {
      const profileFromStorage = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      if (profileFromStorage) {
        setProfile(profileFromStorage);
      }
    };

    initializeProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ProfileContext.Provider value={{ profile, createProfile, updateProfile }}>
      {children}
    </ProfileContext.Provider>
  );
};

export const useProfile = () => useContext(ProfileContext);

export default ProfileProvider;
