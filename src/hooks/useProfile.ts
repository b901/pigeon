import { useEffect, useState } from 'react';
import { useAsyncStorage } from '~hooks/useAsyncStorage.ts';
import { ASYNC_STORAGE_KEYS } from '~constants/keys.ts';

type IProfile = {
  displayName: string;
  avatar: string;
} | null;

const useProfile = () => {
  const [profile, setProfile] = useState<IProfile>(null);
  const { setData, getData } = useAsyncStorage();

  const createProfile = async (newProfile: IProfile) => {
    await setData(ASYNC_STORAGE_KEYS.PROFILE, newProfile);
    setProfile(newProfile);
  };

  useEffect(() => {
    const initProfile = async () => {
      const profileFromAsyncStorage = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      if (profileFromAsyncStorage) {
        setProfile(profileFromAsyncStorage);
      }
    };

    initProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { createProfile, profile };
};

export default useProfile;
