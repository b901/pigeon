import { useCallback, useState } from 'react';
import { REALM_SCHEMA_NAMES, SERVER_PATHS } from '~constants/keys';
import { generateNewUUID } from '~utils/cryptographyHelpers';
import { postData } from '~utils/comm/rest';
import { useQuery, useRealm } from '@realm/react';
import Realm from 'realm';

const useGetNewAcceptedConnections = () => {
  const realm = useRealm();
  const [loading, setLoading] = useState(false);

  const pendingConnectionOffers = useQuery(
    REALM_SCHEMA_NAMES.CONTACT,
    contacts => {
      return contacts.filtered('isServer == false && status == "pending"');
    },
  );

  const getNewAcceptedConnections = useCallback(async () => {
    try {
      setLoading(true);

      if (pendingConnectionOffers?.length > 0) {
        const connectionOfferIds = pendingConnectionOffers.map(
          (connectionOffer: any) => connectionOffer._id,
        );

        const acceptedConnectionOffers = await postData(
          SERVER_PATHS.NEW_ACCEPTED_CONNECTIONS,
          connectionOfferIds,
        );

        if (acceptedConnectionOffers) {
          for (const acceptedConnectionOffer of acceptedConnectionOffers) {
            const contactToUpdate = {
              _id: acceptedConnectionOffer.connectionOfferId,
              theirDid: acceptedConnectionOffer.did,
              avatar: acceptedConnectionOffer.avatar,
              displayName: acceptedConnectionOffer.displayName,
              createdAt: acceptedConnectionOffer.createdAt,
              status: 'connected',
              isNew: true,
            };

            const theirDidData = {
              _id: acceptedConnectionOffer.did,
              publicKey: acceptedConnectionOffer.publicKey,
            };

            realm.write(() => {
              realm.create(
                REALM_SCHEMA_NAMES.CONTACT,
                contactToUpdate,
                Realm.UpdateMode.Modified,
              );
            });

            realm.write(() => {
              realm.create(REALM_SCHEMA_NAMES.DID_DATA, theirDidData);
            });

            const newChatId = generateNewUUID();

            const newChat = {
              _id: newChatId,
              members: [contactToUpdate._id],
              isNew: true,
              isMuted: false,
              isHidden: false,
              isPinned: false,
              isMarkedAsUnread: false,
            };

            realm.write(() => {
              realm.create(REALM_SCHEMA_NAMES.CHAT, newChat);
            });
          }
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }, [pendingConnectionOffers, realm]);

  return { loading, getNewAcceptedConnections, setLoading };
};

export default useGetNewAcceptedConnections;
