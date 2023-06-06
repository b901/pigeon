import { useEffect } from 'react';
import CryptoJS from 'crypto-js';
import * as Keychain from 'react-native-keychain';

// 1. Generate a master key.
// 2. Store the master key in the keychain.
// 3. Use the master key to encrypt and decrypt data.

const useKeystore = () => {
  const generateMasterKey = () => {
    const randomKey = CryptoJS.lib.WordArray.random(32); // generate 32 byte key (256 bits)
    return randomKey.toString(CryptoJS.enc.Hex); // convert key to a hex string
  };

  useEffect(() => {
    const generateMasterKeyAndStore = async () => {
      const masterKey = generateMasterKey();

      const options = {
        accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE, // require user presence through biometry or passcode
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY, // only accessible when device is unlocked
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE, // require key to be stored on secure hardware
      };

      try {
        // store master key securely in keychain
        await Keychain.setGenericPassword('masterKey', masterKey, options);
      } catch (error) {
        console.error('Could not save master key to keychain: ', error);
      }
    };

    generateMasterKeyAndStore();
  }, []);

  return null;
};

export default useKeystore;
