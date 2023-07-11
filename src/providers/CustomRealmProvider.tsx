import React, { createContext, useContext, useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createRealmContext } from '@realm/react';
import Keychain from 'react-native-keychain';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { MASTER_KEY } from '~constants/keys';
import {
  Chat,
  Contact,
  Group,
  KeyPair,
  Message,
  User,
} from '~constants/schemas';
import { useAuth } from '~providers/AuthProvider';
import { colors } from '~constants/colors';

const CustomRealmContext = createContext<any>(null);

export const CustomRealmProvider: React.FC<any> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { authenticated } = useAuth();
  const [realmComponents, setRealmComponents] = useState<any>(null);
  const { secureSetData, secureGetData } = useAsyncStorage();

  const writeMasterKey = async () => {
    try {
      const masterKey = generateRandomBytes(64);
      const options = {
        accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
      };

      await secureSetData(MASTER_KEY, masterKey, options);
      return masterKey;
    } catch (error) {
      console.log(error);
    }
  };

  const getMasterKey = async () => {
    try {
      const masterKeyFromStorage = await secureGetData(MASTER_KEY);
      if (masterKeyFromStorage) {
        return new Uint8Array(masterKeyFromStorage);
      } else {
        return null;
      }
    } catch (error) {
      console.log(error);
    }
  };

  const closeRealmAndResetContext = (realmInstance: any) => {
    realmInstance.close();
    setRealmComponents(null);
  };

  useEffect(() => {
    const initializeRealm = async () => {
      // Always try to fetch existing key first
      let masterKey = await getMasterKey();

      console.log('masterKeyFromStorage', masterKey);

      if (!masterKey && !authenticated) {
        // Only generate a new key if none was found and we're not authenticated
        masterKey = await writeMasterKey();
      }

      if (masterKey) {
        const realmConfig = {
          schema: [KeyPair, Message, Chat, Group, Contact, User],
          encryptionKey: masterKey,
        };

        const { RealmProvider, useRealm, useObject, useQuery } =
          createRealmContext(realmConfig);
        setRealmComponents({ RealmProvider, useRealm, useObject, useQuery });
        setIsLoading(false);
      }
    };

    if (!realmComponents) {
      initializeRealm();
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);

  return isLoading ? (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.white,
      }}>
      <ActivityIndicator size="large" color={colors.primaryBlue} />
    </View>
  ) : (
    <realmComponents.RealmProvider>
      <CustomRealmContext.Provider
        value={{ ...realmComponents, closeRealmAndResetContext }}>
        {children}
      </CustomRealmContext.Provider>
    </realmComponents.RealmProvider>
  );
};

export const useCustomRealm = () => useContext(CustomRealmContext);
