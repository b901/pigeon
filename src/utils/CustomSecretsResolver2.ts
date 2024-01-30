import {
  SecretsResolver,
  Secret,
} from '@sicpa_open_source/didcomm-react-native';
import { REALM_SCHEMA_NAMES } from '~constants/keys.ts';

class CustomSecretsResolver2 implements SecretsResolver {
  private readonly walletRead: any;
  private readonly did: string;

  public constructor(walletRead: any, did: string) {
    this.walletRead = walletRead;
    this.did = did;
  }

  public async get_secret(_secretId: string): Promise<Secret | null> {
    const contact = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: `myDid == "${this.did}"`,
    })[0];

    const privateJWK = this.convertPrivateKeyToJWK(
      contact.privateKey,
      contact.theirPublicKey,
    );

    return this.constructDidSecrets(contact.myDid, privateJWK);
  }

  public async find_secrets(secretIds: string[]): Promise<string[]> {
    const contact = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: `myDid == "${this.did}"`,
    })[0];

    const privateJWK = this.convertPrivateKeyToJWK(
      contact.privateKey,
      contact.theirPublicKey,
    );

    const didSecrets = this.constructDidSecrets(contact.myDid, privateJWK);

    return secretIds.filter(id => id === didSecrets.id);
  }

  private convertPrivateKeyToJWK(publicKey: string, privateKey: string) {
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

export default CustomSecretsResolver2;
