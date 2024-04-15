import { useEffect, useState } from 'react';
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
import { usePushNotifications } from '~providers/PushNotificationsProvider.tsx';
import { setData } from '~utils/asyncStorage.ts';
import { useQuery, useRealm } from '@realm/react';
import { Contact } from '~constants/schemas.ts';

const useInitializeServerHandshake = () => {
  const realm = useRealm();
  const { setDidForServer } = usePushNotifications();
  const [loading, setLoading] = useState(false);

  const serverConnection = useQuery(Contact, contacts => {
    return contacts.filtered('isServer == true');
  })[0];

  useEffect(() => {
    setLoading(true);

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

          realm.write(() => {
            realm.create(REALM_SCHEMA_NAMES.CONTACT, serverContact);
          });

          realm.write(() => {
            realm.create(REALM_SCHEMA_NAMES.DID_DATA, myServerDidData);
          });

          realm.write(() => {
            realm.create(REALM_SCHEMA_NAMES.DID_DATA, theirServerDidData);
          });

          await setData(ASYNC_STORAGE_KEYS.DID_FOR_SERVER, did);

          setDidForServer(did);
        }
      };

      initHandshake()
        .catch(e => {
          console.log(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [realm, serverConnection, setDidForServer]);

  return {
    loading,
  };
};

export default useInitializeServerHandshake;
