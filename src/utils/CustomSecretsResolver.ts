import {
  SecretsResolver,
  Secret,
} from '@sicpa_open_source/didcomm-react-native';
import { REALM_SCHEMA_NAMES } from '~constants/keys.ts';

class CustomSecretsResolver implements SecretsResolver {
  private readonly walletRead: any;

  public constructor(walletRead: any) {
    this.walletRead = walletRead;
  }

  public async get_secret(secretId: string): Promise<Secret | null> {
    const didFromSecretId = secretId.split('#')[0];

    const contact = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: `myDid == "${didFromSecretId}"`,
    })[0];

    const didData = this.walletRead({
      schema: REALM_SCHEMA_NAMES.DID_DATA,
      filtered: `_id == "${didFromSecretId}"`,
    })[0];

    if (contact) {
      const privateJWK = this.convertPrivateKeyToJWK(
        didData.privateKey,
        didData.publicKey,
      );

      const didDoc = this.constructDidSecrets(didFromSecretId, privateJWK);

      console.log('### GET_SECRET - PACKING ###');
      console.log('didData', didData);
      console.log('didDoc', didDoc);
      console.log('### GET_SECRET - PACKING ###');

      return didDoc;
    }

    return null;
  }

  public async find_secrets(secretIds: string[]): Promise<string[]> {
    let matchedSecrets: string[] = [];

    for (const secretId of secretIds) {
      const didFromSecretId = secretId.split('#')[0];

      const contact = this.walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: `myDid == "${didFromSecretId}"`,
      })[0];

      const didData = this.walletRead({
        schema: REALM_SCHEMA_NAMES.DID_DATA,
        filtered: `_id == "${didFromSecretId}"`,
      })[0];

      if (contact) {
        const privateJWK = this.convertPrivateKeyToJWK(
          didData.privateKey,
          didData.publicKey,
        );

        const didSecrets = this.constructDidSecrets(contact.myDid, privateJWK);

        console.log('### FIND_SECRETS - PACKING ###');
        console.log('didData', didData);
        console.log('didDoc', didSecrets);
        console.log('### FIND_SECRETS - PACKING ###');

        if (secretId === didSecrets.id) {
          matchedSecrets.push(secretId);
        }
      }
    }

    return matchedSecrets;
  }

  private convertPrivateKeyToJWK(privateKey: string, publicKey: string) {
    return {
      kty: 'OKP',
      crv: 'X25519',
      x: publicKey,
      d: privateKey,
    };
  }

  private constructDidSecrets(did: string, privateJWK: any): Secret {
    return {
      id: `${did}#key-1`,
      type: 'JsonWebKey2020',
      secret_material: {
        format: 'JWK',
        value: privateJWK,
      },
    };
  }
}

export default CustomSecretsResolver;
