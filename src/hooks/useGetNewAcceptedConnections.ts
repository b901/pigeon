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

      console.log('pendingConnectionOffers', pendingConnectionOffers);

      if (pendingConnectionOffers?.length > 0) {
        const connectionOfferIds = pendingConnectionOffers.map(
          (connectionOffer: any) => connectionOffer._id,
        );

        const acceptedConnectionOffers = await postData(
          SERVER_PATHS.NEW_ACCEPTED_CONNECTIONS,
          connectionOfferIds,
        );

        console.log('acceptedConnectionOffers', acceptedConnectionOffers);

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

            console.log('writtenContact', writtenContact);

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
            console.log('newChat', nc);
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
