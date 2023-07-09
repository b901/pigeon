import React, { createContext, useContext, useEffect, useState } from 'react';
import Realm from 'realm';
import { createRealmContext } from '@realm/react';
import { useAsyncStorage } from '~hooks/useAsyncStorage';
import Keychain from 'react-native-keychain';
import { useAuth } from '~providers/AuthProvider';
import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { MASTER_KEY, REALM_SCHEMA_NAMES } from '~constants/keys';

class KeyPair extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.KEY_PAIR,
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

class Message extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.MESSAGE,
    properties: {
      _id: 'objectId',
      sender: 'User',
      recipient: 'User',
      timestamp: 'date',
      text: 'string',
    },
  };

  _id!: Realm.BSON.ObjectId;
  sender!: User;
  recipient!: User;
  timestamp!: Date;
  text!: string;
}

class Chat extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CHAT,
    properties: {
      _id: 'objectId',
      members: 'User[]',
      messages: 'Message[]',
    },
  };

  _id!: Realm.BSON.ObjectId;
  messages!: Realm.List<Message>;
  members!: Realm.List<User>;
}

class Group extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.GROUP,
    properties: {
      _id: 'objectId',
      name: 'string',
      members: 'User[]',
      messages: 'Message[]',
    },
  };

  _id!: Realm.BSON.ObjectId;
  name!: string;
  members!: Realm.List<User>;
  messages!: Realm.List<Message>;
}

class Contact extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.CONTACT,
    properties: {
      _id: 'objectId',
      user: 'User',
    },
  };

  _id!: Realm.BSON.ObjectId;
  user!: User;
}

class User extends Realm.Object {
  static schema = {
    name: REALM_SCHEMA_NAMES.USER,
    properties: {
      _id: 'objectId',
      did: 'string',
      chats: 'Chat[]',
      groups: 'Group[]',
      contacts: 'Contact[]',
      firstName: 'string?',
      lastName: 'string?',
      avatar: 'string?',
    },
  };

  _id!: Realm.BSON.ObjectId;
  did!: string;
  chats!: Realm.List<Chat>;
  groups!: Realm.List<Group>;
  contacts!: Realm.List<Contact>;
  firstName!: string;
  lastName?: string;
  avatar?: string;
}

const CustomRealmContext = createContext<any>(null);

export const CustomRealmProvider: React.FC<any> = ({ children }) => {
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
          schema: [KeyPair, Message, Chat, Group, Contact, User],
          encryptionKey: masterKey,
        };

        const { RealmProvider, useRealm, useObject, useQuery } =
          createRealmContext(realmConfig);
        setRealmComponents({ RealmProvider, useRealm, useObject, useQuery });
        setIsRealmReady(true);
      }
    };

    if (authenticated && !realmComponents) {
      initializeRealm();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authenticated]);

  return realmComponents ? (
    <realmComponents.RealmProvider>
      <CustomRealmContext.Provider value={{ ...realmComponents, isRealmReady }}>
        {children}
      </CustomRealmContext.Provider>
    </realmComponents.RealmProvider>
  ) : null;
};

export const useCustomRealm = () => useContext(CustomRealmContext);
