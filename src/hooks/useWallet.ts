import { useState, useEffect } from 'react';
import Realm from 'realm';
import * as Keychain from 'react-native-keychain';
import CryptoJS from 'crypto-js';

import { useRealm } from '~providers/RealmProvider';

class KeyPair extends Realm.Object {
  static schema = {
    name: 'KeyPair',
    primaryKey: 'did',
    properties: {
      did: 'string',
      publicKey: 'string',
      privateKey: 'string',
    },
  };

  did!: string;
  publicKey!: string;
  privateKey!: string;
}

class User extends Realm.Object {
  static schema = {
    name: 'User',
    primaryKey: 'did',
    properties: {
      did: 'string',
      messages: 'Message[]',
    },
  };

  did!: string;
  messages!: Message[];
}

class Message extends Realm.Object {
  static schema = {
    name: 'Message',
    primaryKey: 'id',
    properties: {
      id: 'string',
      sender: 'string', // Sender DID
      recipient: 'string', // Recipient DID
      timestamp: 'date',
      text: 'string',
    },
  };

  id!: string;
  sender!: string; // Sender DID
  recipient!: string; // Recipient DID
  timestamp!: Date;
  text!: string;
}

const secureGetKey = async () => {
  let key = '';
  try {
    const credentials = await Keychain.getGenericPassword();
    if (credentials) {
      key = credentials.password;
    } else {
      key = CryptoJS.lib.WordArray.random(256 / 8).toString();
      await Keychain.setGenericPassword('user', key);
    }
  } catch (error) {
    console.log('Could not access keychain', error);
  }
  return key;
};

const useWallet = () => {
  const realm = useRealm();
  const [encryptionKeyString, setEncryptionKeyString] = useState('');

  useEffect(() => {
    secureGetKey().then(key => {
      setEncryptionKeyString(key);
    });
  }, []);

  const storeKeyPair = (keyPair: any) => {
    realm.write(() => {
      const encryptedKeyPair = {
        did: keyPair.did,
        publicKey: keyPair.publicKey,
        privateKey: CryptoJS.AES.encrypt(
          keyPair.privateKey,
          encryptionKeyString,
        ).toString(),
      };

      realm.create('KeyPair', encryptedKeyPair, Realm.UpdateMode.Modified);
    });
  };

  const retrieveKeyPair = (did: string) => {
    const encryptedKeyPair = realm
      .objects<KeyPair>('KeyPair')
      .filtered(`did == "${did}"`)[0];

    if (!encryptedKeyPair) {
      return null;
    }

    return {
      did: encryptedKeyPair.did,
      publicKey: CryptoJS.AES.decrypt(
        encryptedKeyPair.publicKey,
        encryptionKeyString,
      ).toString(CryptoJS.enc.Utf8),
      privateKey: CryptoJS.AES.decrypt(
        encryptedKeyPair.privateKey,
        encryptionKeyString,
      ).toString(CryptoJS.enc.Utf8),
    };
  };

  const storeMessage = (did: string, message: string) => {
    realm.write(() => {
      const user = realm.objects<User>('User').filtered(`did == "${did}"`)[0];
      const encryptedMessage = CryptoJS.AES.encrypt(
        message,
        encryptionKeyString,
      ).toString();
      let messages: string[] = [];
      if (user) {
        messages = user.messages.map(encryptedMessage =>
          CryptoJS.AES.decrypt(encryptedMessage, encryptionKeyString).toString(
            CryptoJS.enc.Utf8,
          ),
        );
      }
      messages.push(encryptedMessage);

      realm.create(
        'User',
        {
          did,
          messages: CryptoJS.AES.encrypt(
            JSON.stringify(messages),
            encryptionKeyString,
          ).toString(),
        },
        Realm.UpdateMode.Modified,
      );
    });
  };

  const retrieveMessages = (did: string) => {
    const user = realm.objects<User>('User').filtered(`did == "${did}"`)[0];

    if (!user) {
      return null;
    }

    return user.messages.map((encryptedMessage: any) =>
      CryptoJS.AES.decrypt(encryptedMessage, encryptionKeyString).toString(
        CryptoJS.enc.Utf8,
      ),
    );
  };

  return { storeKeyPair, retrieveKeyPair, storeMessage, retrieveMessages };
};

export { useWallet };
