import { DIDResolver, DIDDoc } from '@sicpa_open_source/didcomm-react-native';

class CustomDidResolver implements DIDResolver {
  private knownDids: DIDDoc[];

  public constructor(knownDids: DIDDoc[]) {
    this.knownDids = knownDids;
  }

  public async resolve(did: string): Promise<DIDDoc | null> {
    // console.log('CustomDidResolver resolve:', did);
    return this.knownDids.find(ddoc => ddoc.did === did) || null;
  }
}

export default CustomDidResolver;
