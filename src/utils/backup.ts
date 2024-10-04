import * as FileSystem from 'expo-file-system';
import Realm from 'realm';
import Crypto from 'react-native-quick-crypto';
import { deriveKey } from './cryptographyHelpers';
import { Buffer } from 'buffer';
import { gzip, ungzip } from 'pako';
import { getMasterKey, writeMasterKey } from '~utils/masterKey';
import { getData, setData } from '~utils/asyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import {
  Message,
  Chat,
  Group,
  Contact,
  Profile,
  Attachment,
  Body,
  DidCommMessage,
  AttachmentData,
  DidData,
  RepliedToMessage,
  Reaction,
} from '~constants/schemas';

interface BackupMetadata {
  version: string;
  createdAt: string;
  appVersion: string;
  compressionLevel: number;
}

const CURRENT_BACKUP_VERSION = '1.0'; // TODO: Need a dynamic way to create back up versioning that auto increments
const APP_VERSION = '1.0.0'; // TODO: Replace with app's actual version

const createBackupMetadata = (): BackupMetadata => {
  return {
    version: CURRENT_BACKUP_VERSION,
    createdAt: new Date().toISOString(),
    appVersion: APP_VERSION,
    compressionLevel: 6,
  };
};

export const serializeMetadata = (metadata: BackupMetadata): string => {
  return JSON.stringify(metadata);
};

export const deserializeMetadata = (metadataString: string): BackupMetadata => {
  return JSON.parse(metadataString);
};

const compressData = async (data: string): Promise<Buffer> => {
  return Buffer.from(gzip(Buffer.from(data)));
};

const decompressData = async (compressedData: Buffer): Promise<string> => {
  const decompressedArray = ungzip(compressedData);
  return Buffer.from(decompressedArray).toString('utf-8');
};

const toBuffer = (data: string | ArrayBuffer): Buffer => {
  if (typeof data === 'string') {
    return Buffer.from(data, 'binary');
  }
  return Buffer.from(data);
};

export const encryptDatabase = async (
  data: string,
  key: Buffer,
): Promise<string> => {
  const compressedData = await compressData(data);

  const iv = Crypto.randomBytes(16);
  const cipher = Crypto.createCipheriv('aes-256-cbc', key, iv);
  const encryptedParts = [
    toBuffer(cipher.update(compressedData)),
    toBuffer(cipher.final()),
  ];
  const encrypted = Buffer.concat(encryptedParts);

  const hash = Crypto.createHash('sha256').update(encrypted).digest('hex');

  const metadata = createBackupMetadata();
  const metadataString = serializeMetadata(metadata);
  return `${metadataString}|${iv.toString('hex')}${encrypted.toString(
    'hex',
  )}|${hash}`;
};

export const backupUserData = async (
  realm: Realm,
  mnemonic: string,
  path: string,
): Promise<void> => {
  const key = Buffer.from(deriveKey(mnemonic));
  const masterKey = await getMasterKey();

  if (!masterKey) {
    throw new Error('Master key not found');
  }

  try {
    const manualBackup: { [key: string]: any } = {};
    realm.schema.forEach(schema => {
      if (!schema.embedded) {
        const objects = realm.objects(schema.name);
        manualBackup[schema.name] = objects.map(obj => Object.assign({}, obj));
      }
    });

    const realmData = Buffer.from(JSON.stringify(manualBackup)).toString(
      'base64',
    );

    const profile = await getData(ASYNC_STORAGE_KEYS.PROFILE);

    const backupData = {
      realmData: realmData,
      masterKey: Array.from(masterKey),
      profile,
    };

    const jsonData = JSON.stringify(backupData);
    const encryptedData = await encryptDatabase(jsonData, key);

    await FileSystem.writeAsStringAsync(path, encryptedData, {
      encoding: FileSystem.EncodingType.UTF8,
    });
  } catch (error) {
    console.error('Error during backup process:', error);
    throw error;
  }
};

export const restoreUserData = async (mnemonic: string, backupPath: string) => {
  try {
    const key = Buffer.from(deriveKey(mnemonic));
    const encryptedData = await FileSystem.readAsStringAsync(backupPath, {
      encoding: FileSystem.EncodingType.UTF8,
    });

    if (!encryptedData) {
      throw new Error('Backup file is empty or could not be read');
    }

    const parts = encryptedData.split('|');
    if (parts.length !== 3) {
      throw new Error('Invalid backup format: incorrect number of parts');
    }

    const [metadataString, data, storedHash] = parts;

    if (!metadataString || !data || !storedHash) {
      throw new Error('Invalid backup format: missing required parts');
    }

    const ivSize = 32;
    if (data.length <= ivSize) {
      throw new Error(
        'Invalid data: too short to contain IV and encrypted data',
      );
    }

    const iv = Buffer.from(data.slice(0, ivSize), 'hex');
    const encrypted = Buffer.from(data.slice(ivSize), 'hex');

    const calculatedHash = Crypto.createHash('sha256')
      .update(encrypted)
      .digest('hex');

    if (calculatedHash !== storedHash) {
      throw new Error('Backup integrity check failed');
    }

    const decipher = Crypto.createDecipheriv('aes-256-cbc', key, iv);
    const decryptedParts = [
      toBuffer(decipher.update(encrypted)),
      toBuffer(decipher.final()),
    ];
    const decrypted = Buffer.concat(decryptedParts);

    let decompressedData;
    try {
      decompressedData = await decompressData(decrypted);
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

    if (!backupData || !backupData.realmData || !backupData.masterKey) {
      throw new Error('Invalid backup data structure');
    }

    const {
      realmData: realmDataString,
      masterKey: masterKeyArray,
      profile,
    } = backupData;

    const masterKey = new Uint8Array(masterKeyArray);
    await writeMasterKey(masterKey);

    const realmDataJSON = Buffer.from(realmDataString, 'base64').toString(
      'utf-8',
    );
    const realmDataObj = JSON.parse(realmDataJSON);

    const realmConfig = {
      schema: [
        Message,
        Chat,
        Group,
        Contact,
        Profile,
        Attachment,
        Body,
        DidCommMessage,
        AttachmentData,
        DidData,
        RepliedToMessage,
        Reaction,
      ],
      encryptionKey: masterKey,
    };

    const realm = await Realm.open(realmConfig);

    realm.write(() => {
      realm.deleteAll();
    });

    realm.write(() => {
      Object.keys(realmDataObj).forEach(schemaName => {
        const objects = realmDataObj[schemaName];
        if (objects && objects.length > 0) {
          objects.forEach((obj: any) => {
            realm.create(schemaName, obj, Realm.UpdateMode.All);
          });
        }
      });
    });

    realm.close();

    await setData(ASYNC_STORAGE_KEYS.PROFILE, profile);
  } catch (error) {
    console.error('Error restoring backup:', error);
    throw error;
  }
};

export const getBackupSize = async (realm: Realm): Promise<number> => {
  const fileInfo = await FileSystem.getInfoAsync(realm.path, { size: true });
  if (fileInfo.exists && 'size' in fileInfo) {
    return fileInfo.size;
  }
  throw new Error('Unable to get file size');
};

const logObject = (obj: Realm.Object, indent: string = '') => {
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
};

export const logRealmData = (realm: Realm) => {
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
};
