// import { DIDDoc, DIDResolver } from '@sicpa_open_source/didcomm-react-native';
// import { REALM_SCHEMA_NAMES } from '~constants/keys';
// import { BASE_URL_REST } from '@env';
//
// class CustomDidResolver implements DIDResolver {
//   private readonly realm: any;
//
//   public constructor(realm: any) {
//     this.realm = realm;
//   }
//
//   public async resolve(did: string): Promise<DIDDoc | null> {
//     const server = this.realm
//       .objects(REALM_SCHEMA_NAMES.CONTACT)
//       .filtered('isServer == true')[0];
//
//     const contact = this.realm
//       .objects(REALM_SCHEMA_NAMES.CONTACT)
//       .filtered(`myDid == "${did}" OR theirDid == "${did}"`)[0];
//
//     const didData = this.realm
//       .objects(REALM_SCHEMA_NAMES.DID_DATA)
//       .filtered(`_id == "${did}"`)[0];
//
//     if (contact) {
//       const publicJWK = this.convertPublicKeyToJWK(didData.publicKey);
//       return this.constructDidDocument(
//         server.theirDid,
//         publicJWK,
//         contact.routingKeys,
//         did,
//       );
//     } else {
//       return null;
//     }
//   }
//
//   private constructDidDocument(
//     serverDid: string,
//     publicJWK: any,
//     routingKeys: string[],
//     did?: string,
//   ): DIDDoc {
//     const effectiveDid = did || serverDid;
//
//     return {
//       did: effectiveDid,
//       key_agreements: [`${effectiveDid}#key-1`],
//       authentications: [`${effectiveDid}#key-1`],
//       verification_methods: [
//         {
//           id: `${effectiveDid}#key-1`,
//           type: 'JsonWebKey2020',
//           controller: `${effectiveDid}#key-1`,
//           verification_material: {
//             format: 'JWK',
//             value: publicJWK,
//           },
//         },
//       ],
//       services: [
//         {
//           id: `${effectiveDid}#didcomm-1`,
//           kind: {
//             DIDCommMessaging: {
//               service_endpoint: BASE_URL_REST, // TODO: See spec for this
//               accept: ['didcomm/v2'],
//               routing_keys: routingKeys,
//             },
//           },
//         },
//       ],
//     };
//   }
//
//   private convertPublicKeyToJWK(publicKey: string) {
//     return {
//       kty: 'OKP',
//       crv: 'X25519',
//       x: publicKey,
//     };
//   }
// }
//
// export default CustomDidResolver;
