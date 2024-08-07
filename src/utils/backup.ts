import RNFS from 'react-native-fs';
import Realm from 'realm';
import CryptoJS from 'crypto-js';
import { deriveKey } from './cryptographyHelpers';

const BACKUP_VERSION = '1';

export async function encryptDatabase(
  realm: Realm,
  key: CryptoJS.lib.WordArray,
): Promise<string> {
  const plaintext = await RNFS.readFile(realm.path, 'base64');
  const iv = CryptoJS.lib.WordArray.random(16);
  const encrypted = CryptoJS.AES.encrypt(plaintext, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  const hash = CryptoJS.SHA256(plaintext);
  return (
    BACKUP_VERSION + '|' + iv.toString() + encrypted.toString() + '|' + hash
  );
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
      progressCallback(progress);
    },
  });
}

export async function restoreUserData(
  mnemonic: string,
  backupPath: string,
  restorePath: string,
): Promise<void> {
  const key = deriveKey(mnemonic);
  const encryptedData = await RNFS.readFile(backupPath, 'utf8');
  const ivSize = 32;
  const iv = CryptoJS.enc.Hex.parse(encryptedData.slice(0, ivSize));
  const encrypted = encryptedData.slice(ivSize);
  const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });
  await RNFS.writeFile(
    restorePath,
    decrypted.toString(CryptoJS.enc.Base64),
    'base64',
  );
}
