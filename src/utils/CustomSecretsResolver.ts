import {
  SecretsResolver,
  Secret,
} from '@sicpa_open_source/didcomm-react-native';

class CustomSecretsResolver implements SecretsResolver {
  private knownSecrets: Secret[];

  public constructor(knownSecrets: Secret[]) {
    this.knownSecrets = knownSecrets;
  }

  public async get_secret(secretId: string): Promise<Secret | null> {
    // console.log('CustomSecretsResolver get_secret secretId:', secretId);
    return this.knownSecrets.find(secret => secret.id === secretId) || null;
  }

  public async find_secrets(secretIds: string[]): Promise<string[]> {
    console.log('CustomSecretsResolver find_secrets secretIds:', secretIds);
    return secretIds.filter(id =>
      this.knownSecrets.find(secret => secret.id === id),
    );
  }
}

export default CustomSecretsResolver;
