import RNFS from 'react-native-fs';
import Realm from 'realm';
import CryptoJS from 'crypto-js';
import { deriveKey } from './cryptographyHelpers';
import { Buffer } from 'buffer';
import { gzip, ungzip } from 'pako';

interface BackupMetadata {
  version: string;
  createdAt: string;
  appVersion: string;
  compressionLevel: number;
}

const CURRENT_BACKUP_VERSION = '1.0'; // TODO: Need a dynamic way to create back up versioning that auto increments
const APP_VERSION = '1.0.0'; // TODO: Replace with your app's actual version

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
  return gzip(data);
}

async function decompressData(compressedData: Uint8Array): Promise<string> {
  return new TextDecoder().decode(ungzip(compressedData));
}

export async function encryptDatabase(
  realm: Realm,
  key: CryptoJS.lib.WordArray,
): Promise<string> {
  const plaintext = await RNFS.readFile(realm.path, 'base64');
  const compressedData = await compressData(plaintext);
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
  const hash = CryptoJS.SHA256(plaintext);
  const metadata = createBackupMetadata();
  const metadataString = serializeMetadata(metadata);
  return `${metadataString}|${iv.toString()}${encrypted.toString()}|${hash}`;
}

export async function backupUserData(
  realm: Realm,
  mnemonic: string,
  path: string,
  progressCallback: (progress: number) => void,
): Promise<void> {
  const key = deriveKey(mnemonic);
  const encryptedData = await encryptDatabase(realm, key);

  await RNFS.writeFile(path, encryptedData, {
    encoding: 'utf8',
    progressDivider: 10,
    progress: (written: number, total: number) => {
      const progress = written / total;
      console.log('progress loading:', progress);
      progressCallback(progress);
    },
  });

  // TODO: Uncomment for testing
  // await RNFS.writeFile(path, encryptedData, {
  //   encoding: 'utf8',
  // });
  // for (let i = 0; i <= 10; i++) {
  //   await new Promise(resolve => setTimeout(resolve, 100));
  //   progressCallback(i / 10);
  // }
}

export async function restoreUserData(
  mnemonic: string,
  backupPath: string,
  restorePath: string,
): Promise<void> {
  try {
    const key = deriveKey(mnemonic);
    const encryptedData = await RNFS.readFile(backupPath, 'utf8');
    const [metadataString, data, storedHash] = encryptedData.split('|');

    if (!metadataString || !data || !storedHash) {
      throw new Error('Invalid backup format');
    }

    const metadata = deserializeMetadata(metadataString);
    console.log('Restoring backup created at:', metadata.createdAt);
    // TODO: Implement version compatibility check if needed
    // if (metadata.version !== CURRENT_BACKUP_VERSION) {
    //   console.warn('Backup version mismatch. Current version:', CURRENT_BACKUP_VERSION, 'Backup version:', metadata.version);
    // }

    const ivSize = 32;
    const iv = CryptoJS.enc.Hex.parse(data.slice(0, ivSize));
    const encrypted = data.slice(ivSize);
    const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    const decompressedData = await decompressData(
      Buffer.from(decrypted.toString(CryptoJS.enc.Base64), 'base64'),
    );

    const calculatedHash = CryptoJS.SHA256(decompressedData).toString();
    if (calculatedHash !== storedHash) {
      throw new Error('Backup integrity check failed');
    }

    await RNFS.writeFile(restorePath, decompressedData, 'base64');
  } catch (error) {
    console.error('Error during restore:', error);
    throw error;
  }
}

export async function getBackupSize(realm: Realm): Promise<number> {
  const stats = await RNFS.stat(realm.path);
  return stats.size;
}
