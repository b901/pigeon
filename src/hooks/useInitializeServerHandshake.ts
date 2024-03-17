import { useEffect, useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { postData } from '~/utils/comm/rest';
import {
  generatePeerDid,
  encodeUInt8ArrayToBase64String,
  generateNewUUID,
} from '~utils/cryptographyHelpers';
import {
  ASYNC_STORAGE_KEYS,
  REALM_SCHEMA_NAMES,
  SERVER_PATHS,
} from '~constants/keys';
import { useAsyncStorage } from '~hooks/useAsyncStorage.ts';

const useInitializeServerHandshake = () => {
  const { setData, getData } = useAsyncStorage();
  const [didForServer, setDidForServer] = useState<string | null>(null);
  const { walletRead, walletWrite, walletReady } = useWallet();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (walletReady) {
      setLoading(true);
      const serverConnection = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0];

      if (!serverConnection) {
        const { did, privateKey, publicKey } = generatePeerDid();

        const handshakeMessage: any = {
          did,
          publicKey: encodeUInt8ArrayToBase64String(publicKey),
        };

        const initHandshake = async () => {
          const serverContactData = await postData(
            SERVER_PATHS.CLIENT_SERVER_HANDSHAKE,
            handshakeMessage,
          );

          if (serverContactData?.did) {
            const serverContact = {
              _id: generateNewUUID(),
              myDid: did,
              theirDid: serverContactData.did,
              routingKeys: [],
              isServer: true,
              status: 'completed',
            };

            const myServerDidData = {
              _id: did,
              publicKey: handshakeMessage.publicKey,
              privateKey: encodeUInt8ArrayToBase64String(privateKey),
            };

            const theirServerDidData = {
              _id: serverContactData.did,
              publicKey: serverContactData.publicKey,
            };

            const writtenContact = walletWrite(
              REALM_SCHEMA_NAMES.CONTACT,
              serverContact,
            );

            const writtenMyServerDidData = walletWrite(
              REALM_SCHEMA_NAMES.DID_DATA,
              myServerDidData,
            );

            const writtenTheirServerDidData = walletWrite(
              REALM_SCHEMA_NAMES.DID_DATA,
              theirServerDidData,
            );

            if (
              writtenContact &&
              writtenMyServerDidData &&
              writtenTheirServerDidData
            ) {
              await setData(ASYNC_STORAGE_KEYS.DID_FOR_SERVER, did);
              setDidForServer(did);
            }
          }
        };

        initHandshake()
          .then(() => {
            setLoading(false);
          })
          .catch(e => {
            console.log(e);
          });
      }
      setLoading(false);
    } else {
      getData(ASYNC_STORAGE_KEYS.DID_FOR_SERVER)
        .then(d => {
          setDidForServer(d);
        })
        .catch(e => {
          console.log(e);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady]);

  return {
    loading,
    didForServer,
  };
};

export default useInitializeServerHandshake;
