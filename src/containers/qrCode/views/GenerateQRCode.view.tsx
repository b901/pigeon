import React, { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { postData } from '~utils/comm/rest';
import { BlueWarning, ReloadQRCode } from '~assets/icons';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useProfile } from '~providers/ProfileProvider';
import {
  encodeUInt8ArrayToBase64String,
  generateNewUUID,
  generatePeerDid,
} from '~utils/cryptographyHelpers';
import { REALM_SCHEMA_NAMES, SERVER_PATHS } from '~constants/keys';
import { useIsFocused } from '@react-navigation/native';
import { useWallet } from '~providers/WalletProvider';
import IconButton from '~components/IconButton';

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const isFocused = useIsFocused();
  const { profile } = useProfile();
  const { walletWrite, walletRead, walletReady } = useWallet();
  const [idToRenderAsQRCode, setIdToRenderAsQRCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateQrCode = () => {
    setIdToRenderAsQRCode('');
    setError('');
    setLoading(true);

    const { did, publicKey, privateKey } = generatePeerDid();

    const createdAt = new Date();
    const connectionOfferId = generateNewUUID();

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

    const didForServer = walletRead({
      schema: REALM_SCHEMA_NAMES.CONTACT,
      filtered: 'isServer == true',
    })[0]?.myDid;

    const connectionOfferMessage = {
      _id: connectionOfferId,
      connectionOfferId,
      did,
      didForServer,
      publicKey: encodeUInt8ArrayToBase64String(publicKey),
      createdAt,
      displayName: profile.displayName,
      avatar: profile.avatar,
    };

    postData(SERVER_PATHS.CONNECTION_OFFER, connectionOfferMessage)
      .then(id => {
        walletWrite(REALM_SCHEMA_NAMES.CONTACT, connectionOffer);
        setLoading(false);
        setIdToRenderAsQRCode(id);
      })
      .catch(e => {
        console.log(e);
        setError(e.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (walletReady && isFocused && !error) {
      generateQrCode();
    }

    if (!isFocused) {
      setError('');
      setIdToRenderAsQRCode('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, isFocused, error]);

  const renderLoadingOrQRCode = () => {
    if (error) {
      return <IconButton icon={ReloadQRCode} onPress={generateQrCode} />;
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
