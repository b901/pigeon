import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import QRCode from 'react-native-qrcode-svg';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { BlueWarning, ReloadQRCode } from '~assets/icons';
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
import { useIsFocused } from '@react-navigation/native';
import { useWallet } from '~providers/WalletProvider';
import IconButton from '~components/IconButton';

interface IHandshakeMessage {
  _id: string;
  connectionOfferId: string;
  did: string;
  didToSocketMapKey: string;
  publicKey: string;
  createdAt: Date;
  displayName: string;
  avatar?: string;
}

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const { walletWrite, walletRead, walletReady, walletDelete } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { profile } = useProfile();
  const [idToRenderAsQRCode, setIdToRenderAsQRCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const isFocused = useIsFocused();

  const handleQRCodeIdResponse = (connectionOfferTempId: string) => {
    setIdToRenderAsQRCode(connectionOfferTempId);
    setLoading(false);
  };

  const handleQRCodeIdError = (msg: any) => {
    if (msg && walletReady) {
      walletDelete(
        REALM_SCHEMA_NAMES.CONTACT,
        msg.idToDeleteTempContactFromWallet,
      );

      setError(msg.error);
      setLoading(false);
      setIdToRenderAsQRCode('');
    }
  };

  const setUpHandshakeMessage = (): IHandshakeMessage => {
    setIdToRenderAsQRCode('');
    setError(null);
    setLoading(true);

    const { did, publicKey, privateKey } = generatePeerDid();

    const createdAt = new Date();
    const connectionOfferId = uuidv4();

    const connectionOffer = {
      _id: connectionOfferId,
      myDid: did,
      theirDid: '',
      myPublicKey: encodeUInt8ArrayToBase64String(publicKey),
      theirPublicKey: '',
      privateKey: encodeUInt8ArrayToBase64String(privateKey),
      status: 'pending',
      isServer: false,
      createdAt,
      ttl: 10,
    };

    walletWrite(REALM_SCHEMA_NAMES.CONTACT, connectionOffer);

    const didForServer = walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: 'isServer == true',
    })[0].myDid;

    return {
      _id: connectionOfferId,
      connectionOfferId,
      did,
      didToSocketMapKey: didForServer,
      publicKey: encodeUInt8ArrayToBase64String(publicKey),
      createdAt,
      displayName: profile.displayName,
      avatar: profile.avatar,
    };
  };

  const reloadQRCode = () => {
    const handshakeMessage = setUpHandshakeMessage();
    socket
      .timeout(1000)
      .emit(MESSAGE_TYPES.CLIENT_HANDSHAKE_OFFER, handshakeMessage);
  };

  useEffect(() => {
    if (isSocketConnectionEstablished && walletReady && isFocused && !error) {
      const handshakeMessage = setUpHandshakeMessage();

      socket
        .timeout(1000)
        .emit(MESSAGE_TYPES.CLIENT_HANDSHAKE_OFFER, handshakeMessage);

      socket.on(MESSAGE_TYPES.QR_CODE_ID_RESPONSE, handleQRCodeIdResponse);

      socket.on(MESSAGE_TYPES.QR_CODE_ID_ERROR, handleQRCodeIdError);

      return () => {
        socket.off(MESSAGE_TYPES.QR_CODE_ID_RESPONSE);
        socket.off(MESSAGE_TYPES.QR_CODE_ID_ERROR);
        setError(null);
        setLoading(false);
        setIdToRenderAsQRCode('');
      };
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSocketConnectionEstablished, walletReady, isFocused]);

  const renderLoadingOrQRCode = () => {
    if (error?.code === 1001) {
      return <IconButton icon={ReloadQRCode} onPress={reloadQRCode} />;
    } else if (loading) {
      return <ActivityIndicator size={'large'} color={colors.primaryBlue} />;
    } else if (!loading && !error && idToRenderAsQRCode) {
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
      <Spacer distance={'h3'} vertical />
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
