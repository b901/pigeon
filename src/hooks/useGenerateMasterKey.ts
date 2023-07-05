import { useAsyncStorage } from '~hooks/useAsyncStorage';
import CryptoJS from 'crypto-js';
import * as Keychain from 'react-native-keychain';
import { MASTER_KEY, PIN, FIRST_TIME_SETUP } from '~constants/keys';

const useGenerateMasterKey = () => {
  const { setData } = useAsyncStorage();

  const generateMasterKey = () => {
    const randomKey = CryptoJS.lib.WordArray.random(32); // generate 32 byte key (256 bits)
    return randomKey.toString(CryptoJS.enc.Hex); // convert key to a hex string
  };

  const writeMasterKey = async (pin: string) => {
    const hashedPin = CryptoJS.SHA256(pin).toString(CryptoJS.enc.Hex);

    try {
      await setData(PIN, hashedPin);
      const masterKey = generateMasterKey();
      const options = {
        accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
        securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
      };
      await Keychain.setGenericPassword(MASTER_KEY, masterKey, options);
      await setData(FIRST_TIME_SETUP, true);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    writeMasterKey,
  };
};

export default useGenerateMasterKey;
