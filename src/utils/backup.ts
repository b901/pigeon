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
  try {
    const compressed = gzip(data);
    console.log('Data compressed:', data.length, '->', compressed.length);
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
    // Check if the data is actually compressed
    const isCompressed =
      compressedData[0] === 0x1f && compressedData[1] === 0x8b;
    console.log('Is data compressed:', isCompressed);

    if (!isCompressed) {
      console.warn(
        'Data does not appear to be compressed. Attempting to decompress anyway.',
      );
      try {
        const decompressedArray = ungzip(compressedData);
        console.log(
          "Successfully decompressed data that didn't appear compressed.",
        );
        return Buffer.from(decompressedArray).toString('base64');
      } catch (innerError) {
        console.warn(
          "Failed to decompress data that didn't appear compressed. Returning as-is.",
        );
        return Buffer.from(compressedData).toString('base64');
      }
    }

    console.log(
      'Compressed data (first 20 bytes):',
      compressedData.slice(0, 20),
    );
    const decompressedArray = ungzip(compressedData);
    console.log('Decompressed data length:', decompressedArray.length);
    return Buffer.from(decompressedArray).toString('base64');
  } catch (error: any) {
    console.error('Decompression error in decompressData:', error);
    console.error('Decompression error name:', error.name);
    console.error('Decompression error message:', error.message);
    console.error('Decompression error stack:', error.stack);
    console.error('Compressed data length:', compressedData.length);
    console.error(
      'Compressed data (first 20 bytes):',
      compressedData.slice(0, 20),
    );
    throw error;
  }
}

export async function encryptDatabase(
  realm: Realm,
  key: CryptoJS.lib.WordArray,
): Promise<string> {
  const plaintext = await RNFS.readFile(realm.path, 'base64');
  console.log('realm path:', realm.path);
  console.log('Original data length:', plaintext.length);

  const compressedData = await compressData(plaintext);
  console.log('Compressed data length:', compressedData.length);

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
  // Calculate hash from the encrypted data
  const hash = CryptoJS.SHA256(encryptedString).toString();
  console.log('Backup hash:', hash);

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
  console.log('Starting backup using mnemonic:', mnemonic);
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
    console.log('Starting restore using mnemonic:', mnemonic);
    const key = deriveKey(mnemonic);
    const encryptedData = await RNFS.readFile(backupPath, 'utf8');
    console.log('Encrypted data length:', encryptedData.length);

    const [metadataString, data, storedHash] = encryptedData.split('|');

    if (!metadataString || !data || !storedHash) {
      throw new Error('Invalid backup format');
    }

    const metadata = deserializeMetadata(metadataString);
    console.log('Restoring backup created at:', metadata.createdAt);

    const ivSize = 32;
    const iv = CryptoJS.enc.Hex.parse(data.slice(0, ivSize));
    const encrypted = data.slice(ivSize);

    // Calculate hash from the encrypted data
    const calculatedHash = CryptoJS.SHA256(encrypted).toString();
    console.log('Calculated hash:', calculatedHash);
    console.log('Stored hash:', storedHash);

    if (calculatedHash !== storedHash) {
      throw new Error('Backup integrity check failed');
    }

    const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    const decryptedBase64 = decrypted.toString(CryptoJS.enc.Base64);
    console.log('Decrypted data length:', decryptedBase64.length);

    let decompressedData;
    try {
      const compressedData = Buffer.from(decryptedBase64, 'base64');
      console.log('Compressed data length:', compressedData.length);
      decompressedData = await decompressData(compressedData);
      console.log('Decompressed data length:', decompressedData.length);
      console.log(
        'Decompression ratio:',
        decompressedData.length / compressedData.length,
      );
    } catch (decompressError: any) {
      console.error('Decompression error:', decompressError);
      console.error('Decompression error name:', decompressError.name);
      console.error('Decompression error message:', decompressError.message);
      console.error('Decompression error stack:', decompressError.stack);
      throw new Error(`Decompression failed: ${decompressError.message}`);
    }

    await RNFS.writeFile(restorePath, decompressedData, 'base64');
    console.log('Backup successfully restored to:', restorePath);
  } catch (error: any) {
    console.error('Error during restore:', error);
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    throw error;
  }
}

export async function getBackupSize(realm: Realm): Promise<number> {
  const stats = await RNFS.stat(realm.path);
  return stats.size;
}

function logObject(obj: Realm.Object, indent: string = '') {
  Object.keys(obj).forEach(key => {
    const value = obj[key];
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
