import RNFS from 'react-native-fs';
import Realm from 'realm';
import CryptoJS from 'crypto-js';
import { deriveKey } from './cryptographyHelpers';
import { Buffer } from 'buffer';
import { gzip, ungzip } from 'pako';
import { getMasterKey, writeMasterKey } from '~utils/masterKey';
import { getData, setData } from '~utils/asyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';

interface Profile {
  displayName: string;
  avatar: string;
}

interface RestoreBackupData {
  realmData: string;
  masterKey: number[];
  profile?: Profile;
}

interface BackupMetadata {
  version: string;
  createdAt: string;
  appVersion: string;
  compressionLevel: number;
}

const CURRENT_BACKUP_VERSION = '1.0'; // TODO: Need a dynamic way to create back up versioning that auto increments
const APP_VERSION = '1.0.0'; // TODO: Replace with app's actual version

function createBackupMetadata(): BackupMetadata {
  return {
    version: CURRENT_BACKUP_VERSION,
    createdAt: new Date().toISOString(),
    appVersion: APP_VERSION,
    compressionLevel: 6,
  };
}

export function serializeMetadata(metadata: BackupMetadata): string {
  return JSON.stringify(metadata);
}

export function deserializeMetadata(metadataString: string): BackupMetadata {
  return JSON.parse(metadataString);
}

async function compressData(data: string): Promise<Uint8Array> {
  try {
    const compressed = gzip(data);
    return compressed;
  } catch (error: any) {
    console.error('Compression error:', error);
    console.error('Compression error name:', error.name);
    console.error('Compression error message:', error.message);
    console.error('Compression error stack:', error.stack);
    throw error;
  }
}

async function decompressData(compressedData: Uint8Array): Promise<string> {
  try {
    const isCompressed =
      compressedData[0] === 0x1f && compressedData[1] === 0x8b;

    if (!isCompressed) {
      console.warn('Data does not appear to be compressed. Returning as-is.');
      return Buffer.from(compressedData).toString('utf-8');
    }

    const decompressedArray = ungzip(compressedData);
    return Buffer.from(decompressedArray).toString('utf-8');
  } catch (error: any) {
    console.error('Decompression error:', error);
    throw error;
  }
}

export async function encryptDatabase(
  data: string,
  key: CryptoJS.lib.WordArray,
): Promise<string> {
  const compressedData = await compressData(data);

  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(
    Buffer.from(compressedData).toString('base64'),
    key,
    {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    },
  );

  const encryptedString = encrypted.toString();
  const hash = CryptoJS.SHA256(encryptedString).toString();

  const metadata = createBackupMetadata();
  const metadataString = serializeMetadata(metadata);
  return `${metadataString}|${iv.toString()}${encryptedString}|${hash}`;
}

export async function backupUserData(
  realm: Realm,
  mnemonic: string,
  path: string,
  progressCallback: (progress: number) => void,
): Promise<void> {
  const key = deriveKey(mnemonic);
  const masterKey = await getMasterKey();
  const realmData = await RNFS.readFile(realm.path, 'base64');

  if (!masterKey) {
    throw new Error('Master key not found');
  }

  let profile;
  try {
    profile = await getData(ASYNC_STORAGE_KEYS.PROFILE);
  } catch (error) {
    console.error('Error fetching profile:', error);
  }

  const backupData: RestoreBackupData = {
    realmData: realmData,
    masterKey: Array.from(masterKey),
    profile,
  };

  const jsonData = JSON.stringify(backupData);

  const encryptedData = await encryptDatabase(jsonData, key);

  await RNFS.writeFile(path, encryptedData, {
    encoding: 'utf8',
    progressDivider: 10,
    progress: (written: number, total: number) => {
      const progress = written / total;
      progressCallback(progress);
    },
  });
}

export async function restoreUserData(
  mnemonic: string,
  backupPath: string,
  setRealmPath: (path: string) => void,
) {
  const key = deriveKey(mnemonic);
  const encryptedData = await RNFS.readFile(backupPath, 'utf8');

  const [metadataString, data, storedHash] = encryptedData.split('|');

  if (!metadataString || !data || !storedHash) {
    throw new Error('Invalid backup format');
  }

  const ivSize = 32;
  const iv = CryptoJS.enc.Hex.parse(data.slice(0, ivSize));
  const encrypted = data.slice(ivSize);

  const calculatedHash = CryptoJS.SHA256(encrypted).toString();

  if (calculatedHash !== storedHash) {
    throw new Error('Backup integrity check failed');
  }

  const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  const decryptedString = decrypted.toString(CryptoJS.enc.Utf8);

  let decompressedData;
  try {
    decompressedData = await decompressData(
      Buffer.from(decryptedString, 'base64'),
    );
  } catch (error) {
    console.error('Decompression error:', error);
    throw new Error('Failed to decompress data');
  }

  let backupData;
  try {
    backupData = JSON.parse(decompressedData);
  } catch (error) {
    throw new Error('Failed to parse backup data');
  }

  if (!backupData.realmData || !backupData.masterKey) {
    throw new Error('Invalid backup data structure');
  }

  try {
    const {
      realmData: realmDataString,
      masterKey: masterKeyArray,
      profile,
    } = backupData;

    const realmData = realmDataString;
    const masterKey = new Uint8Array(masterKeyArray);
    const defaultRealmPath = `${RNFS.DocumentDirectoryPath}/default.realm`;

    await RNFS.writeFile(defaultRealmPath, realmData, 'base64');
    await writeMasterKey(masterKey);

    setRealmPath(defaultRealmPath);
    setData(ASYNC_STORAGE_KEYS.PROFILE, profile);
  } catch (error) {
    console.error('Error restoring backup:', error);
    throw error;
  }
}
export async function getBackupSize(realm: Realm): Promise<number> {
  const stats = await RNFS.stat(realm.path);
  return stats.size;
}

function logObject(obj: Realm.Object, indent: string = '') {
  Object.keys(obj).forEach(key => {
    const value = (obj as any)[key];
    if (value instanceof Realm.Object) {
      console.log(`${indent}${key}:`);
      logObject(value, indent + '  ');
    } else if (Array.isArray(value)) {
      console.log(`${indent}${key}: [Array with ${value.length} items]`);
    } else {
      console.log(`${indent}${key}: ${JSON.stringify(value)}`);
    }
  });
}

export function logRealmData(realm: Realm) {
  console.log('--- Realm Data Log ---');

  realm.schema.forEach(schema => {
    if (!schema.embedded) {
      console.log(`\n${schema.name}:`);
      const objects = realm.objects(schema.name);

      if (objects.length === 0) {
        console.log('  No objects of this type');
      } else {
        objects.forEach((obj, index) => {
          console.log(`  Object ${index + 1}:`);
          logObject(obj, '    ');
        });
      }
    } else {
      console.log(`\n${schema.name}: [Embedded Object]`);
    }
  });

  console.log('\n--- End of Realm Data Log ---');
}
