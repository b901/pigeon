import { useState } from 'react';
import { useWallet } from '~providers/WalletProvider';
import { REALM_SCHEMA_NAMES, SERVER_PATHS } from '~constants/keys';
import { generateNewUUID } from '~utils/cryptographyHelpers';
import { postData } from '~utils/comm/rest';

const useGetNewAcceptedConnections = () => {
  const { walletWrite, walletRead } = useWallet();
  const [loading, setLoading] = useState(false);

  const getNewAcceptedConnections = async () => {
    try {
      setLoading(true);

      const pendingConnectionOffers = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == false && status == "pending"',
      });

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

            const writtenContact = walletWrite(
              REALM_SCHEMA_NAMES.CONTACT,
              contactToUpdate,
            );

            walletWrite(REALM_SCHEMA_NAMES.DID_DATA, theirDidData);

            const newChatId = generateNewUUID();

            const newChat = {
              _id: newChatId,
              members: [writtenContact._id],
              isNew: true,
              isMuted: false,
              isHidden: false,
              isPinned: false,
              isMarkedAsUnread: false,
            };

            const nc = walletWrite(REALM_SCHEMA_NAMES.CHAT, newChat);
          }
        }
      }
      setLoading(false);
    } catch (e) {
      console.log(e);
      throw e;
    }
  };

  return { loading, getNewAcceptedConnections, setLoading };
};

export default useGetNewAcceptedConnections;
