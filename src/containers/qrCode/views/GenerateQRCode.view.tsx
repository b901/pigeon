import React, { useCallback, useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { BlueWarning } from '~assets/icons';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useProfile } from '~providers/ProfileProvider';
import {
  encodeUInt8ArrayToBase64String,
  generatePeerDid,
} from '~utils/cryptographyHelpers';
import { useSocketConnection } from '~providers/SocketConnectionProvider';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';
import { useFocusEffect } from '@react-navigation/native';
import { useWallet } from '~providers/WalletProvider';

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const { walletWrite, walletRead, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { profile } = useProfile();
  const [idToRenderAsQRCode, setIdToRenderAsQRCode] = useState('');
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (isSocketConnectionEstablished && walletReady) {
        setLoading(true);

        const { did, publicKey, privateKey } = generatePeerDid();
        const createdAt = new Date();
        const pendingContactId = new Realm.BSON.UUID();

        const pendingContact = {
          _id: pendingContactId,
          myDid: did,
          theirDid: '',
          myPublicKey: encodeUInt8ArrayToBase64String(publicKey),
          theirPublicKey: '',
          privateKey: encodeUInt8ArrayToBase64String(privateKey),
          status: 'pending',
          isServer: false,
          createdAt,
          ttl: 10,
          ...profile,
        };

        walletWrite(REALM_SCHEMA_NAMES.CONTACT, pendingContact);

        const didForServer = walletRead({
          schema: REALM_SCHEMA_NAMES.CONTACT,
          filtered: 'isServer == true',
        })[0].myDid;

        const handshakeMessage = {
          pendingContactId,
          did,
          didToSocketMapKey: didForServer,
          publicKey: encodeUInt8ArrayToBase64String(publicKey),
          createdAt,
          ...profile,
        };

        const handleQRCodeIdResponse = (
          dbEntryWithHandshakeOfferDataId: string,
        ) => {
          setIdToRenderAsQRCode(dbEntryWithHandshakeOfferDataId);
          setLoading(false);
          console.log(dbEntryWithHandshakeOfferDataId);
        };

        socket
          .timeout(1000)
          .emit(MESSAGE_TYPES.CLIENT_HANDSHAKE_OFFER, handshakeMessage);

        socket.on(MESSAGE_TYPES.QR_CODE_ID_RESPONSE, handleQRCodeIdResponse);

        return () => {
          socket.off(MESSAGE_TYPES.QR_CODE_ID_RESPONSE, handleQRCodeIdResponse);
        };
      }

      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isSocketConnectionEstablished, walletReady]),
  );

  const renderLoadingOrQRCode = () => {
    if (loading) {
      return <ActivityIndicator size={'large'} color={colors.primaryBlue} />;
    } else if (!loading && idToRenderAsQRCode) {
      return <QRCode size={normalizeSize(180)} value={idToRenderAsQRCode} />;
    }
  };

  return (
    <View style={styles.container}>
      <Spacer distance={'h6'} vertical />
      <View style={styles.topText}>
        <CustomText
          variant={'h4'}
          text={'Share this code with person you are trying to connect.'}
          weight={'medium'}
          color={colors.black}
          textAlign={'center'}
        />
      </View>
      <Spacer distance={'h3'} vertical />
      <View style={styles.qrCodeContainer}>{renderLoadingOrQRCode()}</View>
      <Spacer distance={'h4'} vertical />
      <View style={styles.bottomText}>
        <BlueWarning />
        <Spacer distance={'h6'} vertical />
        <CustomText
          variant={'h5'}
          text={
            'This is a single use code for your use only. Get a new code each time you want to connect with people.'
          }
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
        />
      </View>
      <Spacer distance={'h1'} vertical />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  qrCodeContainer: {
    width: normalizeSize(250),
    height: normalizeSize(250),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bluishWhiteLight,
    borderRadius: normalizeSize(10),
  },
  topText: {
    maxWidth: normalizeSize(250),
  },
  bottomText: {
    maxWidth: normalizeSize(300),
    alignItems: 'center',
  },
});

export default GenerateQRCodeView;
