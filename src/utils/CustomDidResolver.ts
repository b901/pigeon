import { DIDResolver, DIDDoc } from '@sicpa_open_source/didcomm-react-native';
import { REALM_SCHEMA_NAMES } from '~constants/keys.ts';

class CustomDidResolver implements DIDResolver {
  private readonly walletRead: any;

  public constructor(walletRead: any) {
    this.walletRead = walletRead;
  }

  public async resolve(did: string): Promise<DIDDoc | null> {
    const server = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: 'isServer == true',
    })[0];

    const contact = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: `myDid == "${did}" OR theirDid == "${did}"`,
    })[0];

    const didData = this.walletRead({
      schema: REALM_SCHEMA_NAMES.DID_DATA,
      filtered: `_id == "${did}"`,
    })[0];

    if (contact) {
      const publicJWK = this.convertPublicKeyToJWK(didData.publicKey);
      const didDoc = this.constructDidDocument(
        server.theirDid,
        publicJWK,
        contact.routingKeys,
        did,
      );

      console.log('### RESOLVE - PACKING ###');
      console.log('didData', didData);
      console.log('didDoc', JSON.stringify(didDoc));
      console.log('### RESOLVE - PACKING ###');

      return didDoc;
    } else {
      return null;
    }
  }

  private constructDidDocument(
    serverDid: string,
    publicJWK: any,
    routingKeys: string[],
    did?: string,
  ): DIDDoc {
    const effectiveDid = did || serverDid;

    return {
      did: effectiveDid,
      key_agreements: [`${effectiveDid}#key-1`],
      authentications: [`${effectiveDid}#key-1`],
      verification_methods: [
        {
          id: `${effectiveDid}#key-1`,
          type: 'JsonWebKey2020',
          controller: `${effectiveDid}#key-1`,
          verification_material: {
            format: 'JWK',
            value: publicJWK,
          },
        },
      ],
      services: [
        {
          id: `${effectiveDid}#didcomm-1`,
          kind: {
            DIDCommMessaging: {
              service_endpoint: 'http://192.168.1.196:3000', // TODO: See spec for this
              accept: ['didcomm/v2'],
              routing_keys: routingKeys,
            },
          },
        },
      ],
    };
  }

  private convertPublicKeyToJWK(publicKey: string) {
    return {
      kty: 'OKP',
      crv: 'X25519',
      x: publicKey,
    };
  }
}

export default CustomDidResolver;
