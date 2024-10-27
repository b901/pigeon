import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { ASYNC_STORAGE_KEYS, KEYSTORE_SERVICE_NAMES } from '~constants/keys';
import { secureGetData, secureSetData } from '~utils/asyncStorage';
import Keychain from 'react-native-keychain';

const keystoreOptions = {
  // TODO: This triggers a prompt for keychain biometrics to get the master key on iOS. This is different biometrics from the
  //  one we use for authentication. It's a good idea to use this option, but it's commented out for now, as we need to
  //  update the mechanism that deals with getting the master key. If we skip this step during login, the app will crash,
  //  as it will generate and store the new master key that overwrites the old one and the user will lose access to their data.
  // accessControl: Keychain.ACCESS_CONTROL.USER_PRESENCE,
  accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
  securityLevel: Keychain.SECURITY_LEVEL.SECURE_HARDWARE,
};

export const writeMasterKey = async (masterKey?: Uint8Array) => {
  try {
    const options = {
      ...keystoreOptions,
      service: KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
    };

    let mKey: Uint8Array;

    if (masterKey) {
      mKey = masterKey;
    } else {
      mKey = generateRandomBytes(64);
    }

    await secureSetData(ASYNC_STORAGE_KEYS.MASTER_KEY, mKey, options);

    return mKey;
  } catch (e) {
    console.log(e);
  }
};

export const getMasterKey = async () => {
  try {
    return (await secureGetData(
      ASYNC_STORAGE_KEYS.MASTER_KEY,
      KEYSTORE_SERVICE_NAMES.MASTER_KEY_SERVICE,
    )) as Uint8Array;
  } catch (e) {
    console.log(e);
  }
};
