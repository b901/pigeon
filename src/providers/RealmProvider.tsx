import React, { createContext, useContext, useEffect, useState } from 'react';
import Realm from 'realm';
import { createRealmContext } from '@realm/react';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import Keychain from 'react-native-keychain';
import { MASTER_KEY } from '~constants/keys';
import { useAuth } from '~providers/AuthProvider';
import { generateRandomBytes } from '~utils/cryptographyHelpers';

class KeyPair extends Realm.Object {
  static schema = {
    name: 'KeyPair',
    primaryKey: 'did',
    properties: {
      _id: 'objectId',
      did: 'string',
      publicKey: 'string',
      privateKey: 'string',
    },
  };

  _id!: Realm.BSON.ObjectId;
  did!: string;
  publicKey!: string;
  privateKey!: string;
}

class User extends Realm.Object {
  static schema = {
    name: 'User',
    primaryKey: 'did',
    properties: {
      _id: 'objectId',
      did: 'string',
      messages: 'Message[]',
      groups: 'Group[]',
      firstName: 'string',
      lastName: 'string',
      gender: 'string',
      avatar: 'string',
    },
  };

  _id!: Realm.BSON.ObjectId;
  did!: string;
  messages!: Message[];
}

class Message extends Realm.Object {
  static schema = {
    name: 'Message',
    primaryKey: 'id',
    properties: {
      _id: 'objectId',
      senderDID: 'string',
      recipientDID: 'string',
      timestamp: 'date',
      text: 'string',
    },
  };

  id!: Realm.BSON.ObjectId;
  senderDID!: string;
  recipientDID!: string;
  timestamp!: Date;
  text!: string;
}

const RealmContext = createContext<any>(null);

export const RealmProvider: React.FC<any> = ({ children }) => {
  const { authenticated } = useAuth();
  const [realmComponents, setRealmComponents] = useState<any>(null);
  const [isRealmReady, setIsRealmReady] = useState<boolean>(false);
  const { secureSetData, secureGetData } = useAsyncStorage();

  const generateMasterKey = () => {
    return generateRandomBytes(64);
  };

  const writeMasterKey = async () => {
    try {
      const masterKey = generateMasterKey();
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
      return await secureGetData(MASTER_KEY);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const initializeRealm = async () => {
      let masterKey = await getMasterKey();

      if (!masterKey) {
        masterKey = await writeMasterKey();
      }

      if (masterKey) {
        const realmConfig = {
          schema: [User, Message, KeyPair],
          encryptionKey: masterKey,
        };

        const components = await createRealmContext(realmConfig);

        setRealmComponents(components);
        setIsRealmReady(true);
      }
    };

    if (authenticated) {
      initializeRealm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);

  return (
    <RealmContext.Provider value={{ ...realmComponents, isRealmReady }}>
      {children}
    </RealmContext.Provider>
  );
};

export const useCustomRealm = () => useContext(RealmContext);
