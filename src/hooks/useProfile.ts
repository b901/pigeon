import { useEffect, useState } from 'react';
import { useAsyncStorage } from '~hooks/useAsyncStorage.ts';
import { ASYNC_STORAGE_KEYS } from '~constants/keys.ts';
import { useAuth } from '~providers/AuthProvider.tsx';

type IProfile = {
  displayName: string;
  avatar: string;
} | null;

const useProfile = () => {
  const { setUpCompleted } = useAuth();
  const [profile, setProfile] = useState<IProfile>(null);
  const [loading, setLoading] = useState(false);
  const { setData, getData } = useAsyncStorage();

  const createProfile = async (newProfile: IProfile) => {
    setLoading(true);
    await setData(ASYNC_STORAGE_KEYS.PROFILE, newProfile);
    setProfile(newProfile);
    setLoading(false);
  };

  useEffect(() => {
    const initProfile = async () => {
      setLoading(true);
      const profileFromAsyncStorage = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      if (profileFromAsyncStorage) {
        setProfile(profileFromAsyncStorage);
      }
      setLoading(false);
    };

    if (setUpCompleted) {
      initProfile();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setUpCompleted]);

  return { createProfile, profile, loading };
};

export default useProfile;
