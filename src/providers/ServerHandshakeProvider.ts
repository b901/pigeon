import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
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
import { usePushNotifications } from '~providers/PushNotificationsProvider';
import { setData } from '~utils/asyncStorage';
import { useRealm } from '@realm/react';
import { ErrorCodes, ErrorMessages } from '~utils/errors/ErrorCodes';
import CustomError from '~utils/errors/CustomError';

const initialState = {
  loading: false,
  error: '',
  retryHandshake: async () => {},
};

const ServerHandshakeContext = createContext<any>(initialState);

const ServerHandshakeProvider = ({ children }: any) => {
  const realm = useRealm();
  const { setDidForServer } = usePushNotifications();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getServerConnection = useCallback(() => {
    try {
      return realm
        .objects(REALM_SCHEMA_NAMES.CONTACT)
        .filtered('isServer = true')[0];
    } catch (e) {
      if (e instanceof CustomError) {
        setError(e.message);
      } else {
        setError(ErrorMessages[ErrorCodes.UNKNOWN_ERROR]);
      }
    }
  }, [realm]);

  const initHandshake = useCallback(async () => {
    try {
      const serverConnection = getServerConnection();

      if (!serverConnection) {
        setLoading(true);

        const { did, privateKey, publicKey } = generatePeerDid();

        const handshakeMessage: any = {
          did,
          publicKey: encodeUInt8ArrayToBase64String(publicKey),
        };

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

          try {
            const createdServerContact = realm.write(() => {
              return realm.create(REALM_SCHEMA_NAMES.CONTACT, serverContact);
            });

            if (createdServerContact) {
              const createdMyServerDidData = realm.write(() => {
                return realm.create(
                  REALM_SCHEMA_NAMES.DID_DATA,
                  myServerDidData,
                );
              });

              if (createdMyServerDidData) {
                const createdTheirServerDidData = realm.write(() => {
                  return realm.create(
                    REALM_SCHEMA_NAMES.DID_DATA,
                    theirServerDidData,
                  );
                });

                if (!createdTheirServerDidData) {
                  try {
                    realm.write(() => {
                      realm.delete(createdMyServerDidData);
                      realm.delete(createdServerContact);
                    });
                  } catch (e) {
                    console.error(
                      ErrorMessages[ErrorCodes.REALM_DELETE_ERROR],
                      e,
                    );
                    setError(ErrorMessages[ErrorCodes.SERVER_HANDSHAKE_ERROR]);
                  }
                }
              }
            }
          } catch (e) {
            console.error(ErrorMessages[ErrorCodes.REALM_WRITE_ERROR], e);
            setError(ErrorMessages[ErrorCodes.SERVER_HANDSHAKE_ERROR]);
          }

          await setData(ASYNC_STORAGE_KEYS.DID_FOR_SERVER, did);

          setDidForServer(did);
        }
      }
    } catch (e) {
      if (e instanceof CustomError) {
        setError(e.message);
      } else {
        setError(ErrorMessages[ErrorCodes.UNKNOWN_ERROR]);
      }
    } finally {
      setLoading(false);
    }
  }, [realm, setDidForServer, getServerConnection]);

  const retryHandshake = useCallback(async () => {
    setError('');
    setLoading(true);
    await initHandshake();
  }, [initHandshake]);

  useEffect(() => {
    initHandshake();
  }, [initHandshake]);

  return (
    <ServerHandshakeContext.Provider
      value={{
        loading,
        error,
        retryHandshake,
      }}>
      {children}
    </ServerHandshakeContext.Provider>
  );
};

export const useServerHandshake = () => useContext(ServerHandshakeContext);

export default ServerHandshakeProvider;
