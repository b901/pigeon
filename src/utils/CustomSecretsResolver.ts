// import {
//   Secret,
//   SecretsResolver,
// } from '@sicpa_open_source/didcomm-react-native';
// import { REALM_SCHEMA_NAMES } from '~constants/keys';
//
// class CustomSecretsResolver implements SecretsResolver {
//   private readonly realm: any;
//
//   public constructor(realm: any) {
//     this.realm = realm;
//   }
//
//   public async get_secret(secretId: string): Promise<Secret | null> {
//     const didFromSecretId = secretId.split('#')[0];
//
//     const contact = this.realm
//       .objects(REALM_SCHEMA_NAMES.CONTACT)
//       .filtered(`myDid == "${didFromSecretId}"`)[0];
//
//     const didData = this.realm
//       .objects(REALM_SCHEMA_NAMES.DID_DATA)
//       .filtered(`_id == "${didFromSecretId}"`)[0];
//
//     if (contact) {
//       const privateJWK = this.convertPrivateKeyToJWK(
//         didData.privateKey,
//         didData.publicKey,
//       );
//
//       return this.constructDidSecrets(didFromSecretId, privateJWK);
//     }
//
//     return null;
//   }
//
//   public async find_secrets(secretIds: string[]): Promise<string[]> {
//     let matchedSecrets: string[] = [];
//
//     for (const secretId of secretIds) {
//       const didFromSecretId = secretId.split('#')[0];
//
//       const contact = this.realm
//         .objects(REALM_SCHEMA_NAMES.CONTACT)
//         .filtered(`myDid == "${didFromSecretId}"`)[0];
//
//       const didData = this.realm
//         .objects(REALM_SCHEMA_NAMES.DID_DATA)
//         .filtered(`_id == "${didFromSecretId}"`)[0];
//
//       if (contact) {
//         const privateJWK = this.convertPrivateKeyToJWK(
//           didData.privateKey,
//           didData.publicKey,
//         );
//
//         const didSecrets = this.constructDidSecrets(contact.myDid, privateJWK);
//
//         if (secretId === didSecrets.id) {
//           matchedSecrets.push(secretId);
//         }
//       }
//     }
//
//     return matchedSecrets;
//   }
//
//   private convertPrivateKeyToJWK(privateKey: string, publicKey: string) {
//     return {
//       kty: 'OKP',
//       crv: 'X25519',
//       x: publicKey,
//       d: privateKey,
//     };
//   }
//
//   private constructDidSecrets(did: string, privateJWK: any): Secret {
//     return {
//       id: `${did}#key-1`,
//       type: 'JsonWebKey2020',
//       secret_material: {
//         format: 'JWK',
//         value: privateJWK,
//       },
//     };
//   }
// }
//
// export default CustomSecretsResolver;
