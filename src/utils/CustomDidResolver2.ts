import { DIDResolver, DIDDoc } from '@sicpa_open_source/didcomm-react-native';
import { REALM_SCHEMA_NAMES } from '~constants/keys.ts';

class CustomDidResolver2 implements DIDResolver {
  private readonly walletRead: any;

  public constructor(walletRead: any) {
    this.walletRead = walletRead;
  }

  public async resolve(did: string): Promise<DIDDoc | null> {
    const server = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: 'isServer == true',
    })[0];

    const me = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: `myDid == "${did}"`,
    })[0];

    const them = this.walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: `theirDid == "${did}"`,
    })[0];

    if (me) {
      const publicJWK = this.convertPublicKeyToJWK(me.myPublicKey);
      return this.constructDidDocument(server.theirDid, publicJWK, did);
    }

    if (them) {
      const publicJWK = this.convertPublicKeyToJWK(them.theirPublicKey);
      return this.constructDidDocument(server.theirDid, publicJWK, did);
    }
  }

  private constructDidDocument(
    serverDid: string,
    publicJWK: any,
    did?: string,
  ): DIDDoc {
    const effectiveDid = did || serverDid;
    const routingKeys = did ? [`${serverDid}#key-1`] : [];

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
    console.log('publicKey', publicKey);
    return {
      kty: 'OKP',
      crv: 'X25519',
      x: publicKey,
    };
  }
}

export default CustomDidResolver2;
