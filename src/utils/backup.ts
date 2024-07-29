import RNFS from 'react-native-fs';
import Realm from 'realm';
import CryptoJS from 'crypto-js';
import { deriveKey } from './cryptographyHelpers';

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
  return iv.toString() + encrypted.toString();
}

export async function backupDatabase(
  realm: Realm,
  mnemonic: string,
  path: string,
): Promise<void> {
  const key = deriveKey(mnemonic);
  const encryptedData = await encryptDatabase(realm, key);
  await RNFS.writeFile(path, encryptedData, 'utf8');
}

export async function restoreDatabase(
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
