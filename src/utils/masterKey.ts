import { generateRandomBytes } from '~utils/cryptographyHelpers';
import { ASYNC_STORAGE_KEYS, KEYSTORE_SERVICE_NAMES } from '~constants/keys';
import { secureGetData, secureSetData } from '~utils/asyncStorage';
import { ariesAskar } from '@hyperledger/aries-askar-react-native';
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

export const writeAskarMasterKey = async (): Promise<string> => {
  try {
    const keyBase58 = ariesAskar.storeGenerateRawKey({});

    const keyBase64 = Buffer.from(keyBase58, 'utf-8').toString('base64');

    await Keychain.setGenericPassword('Askar', keyBase64, {
      service: KEYSTORE_SERVICE_NAMES.ASKAR_MASTER_KEY_SERVICE,
      ...keystoreOptions,
    });

    return keyBase58;
  } catch (e) {
    console.error('Error writing Askar master key:', e);
    throw e;
  }
};

export const getAskarMasterKey = async (): Promise<string | null> => {
  try {
    const credentials = await Keychain.getGenericPassword({
      service: KEYSTORE_SERVICE_NAMES.ASKAR_MASTER_KEY_SERVICE,
    });

    if (credentials) {
      const keyBase64 = credentials.password;
      const keyBase58 = Buffer.from(keyBase64, 'base64').toString('utf-8');

      return keyBase58;
    } else {
      return null;
    }
  } catch (e) {
    console.error('Error getting Askar master key:', e);
    throw e;
  }
};
