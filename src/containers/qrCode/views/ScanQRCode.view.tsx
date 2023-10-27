import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Vibration,
  ImageBackground,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import QRCodeScanner from 'react-native-qrcode-scanner';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import SCREENS from '~constants/screens';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useSocketConnection } from '~providers/SocketConnectionProvider';
import { useProfile } from '~providers/ProfileProvider';
import {
  encodeUInt8ArrayToBase64String,
  generatePeerDid,
} from '~utils/cryptographyHelpers';
import { MESSAGE_TYPES, REALM_SCHEMA_NAMES } from '~constants/keys';
import { useWallet } from '~providers/WalletProvider';

interface IScannedData {
  data?: string;
}

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { profile } = useProfile();
  const navigation = useNavigation<any>();
  const [scannedData, setScannedData] = useState<IScannedData>({});

  useEffect(() => {
    if (scannedData.data && walletReady && isSocketConnectionEstablished) {
      const { did, publicKey, privateKey } = generatePeerDid();

      const connectionAcceptanceId = new Realm.BSON.UUID();

      const connectionAcceptance = {
        _id: connectionAcceptanceId,
        myDid: did,
        theirDid: '',
        myPublicKey: encodeUInt8ArrayToBase64String(publicKey),
        theirPublicKey: '',
        privateKey: encodeUInt8ArrayToBase64String(privateKey),
        status: 'pending',
        isServer: false,
        ...profile,
      };

      walletWrite(REALM_SCHEMA_NAMES.CONTACT, connectionAcceptance);

      const didForServer = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0].myDid;

      const handshakeMessage = {
        connectionAcceptanceId,
        connectionOfferTempId: scannedData.data,
        did,
        didToSocketMapKey: didForServer,
        publicKey: encodeUInt8ArrayToBase64String(publicKey),
        ...profile,
      };

      socket
        .timeout(1000)
        .emit(MESSAGE_TYPES.CLIENT_HANDSHAKE_ACCEPT, handshakeMessage);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, scannedData.data, isSocketConnectionEstablished]);

  const handleScan = (data: IScannedData) => {
    if (data) {
      Vibration.vibrate(500);
      setScannedData(data);
    }
  };

  return (
    <View style={styles.container}>
      <CustomText
        variant={'h2'}
        text={'Scan QR code to connect'}
        weight={'medium'}
        color={colors.black}
        textAlign={'center'}
      />
      <Spacer distance={'h7'} vertical />
      <View style={styles.infoDetailsContainer}>
        <CustomText
          variant={'h5'}
          text={
            'Place the QR code inside the area and scanning will start automatically'
          }
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
        />
      </View>
      <QRCodeScanner
        onRead={handleScan}
        cameraProps={{ ratio: '1:1' }}
        cameraStyle={styles.camera}
        showMarker={true}
        customMarker={
          <ImageBackground
            style={styles.rectangleContainer}
            source={require('~assets/images/cameraFrame.png')}
          />
        }
      />
      <View style={styles.infoDetailsContainer}>
        <CustomText
          variant={'h4'}
          text={'Let people connect to you?'}
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
        />
        <Pressable onPress={() => navigation.jumpTo(SCREENS.GENERATE_QR_CODE)}>
          <CustomText
            variant={'h4'}
            text={'Generate your QR code here.'}
            weight={'medium'}
            color={colors.charcoalBlack}
            textAlign={'center'}
            underline
          />
        </Pressable>
      </View>
      <Spacer distance={'h1'} vertical />
      <Spacer distance={'h3'} vertical />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  camera: {
    width: normalizeSize(195),
    height: normalizeSize(195),
    alignSelf: 'center',
  },
  rectangleContainer: {
    width: normalizeSize(250),
    height: normalizeSize(250),
  },
  infoDetailsContainer: {
    maxWidth: normalizeSize(300),
  },
});

export default GenerateQRCodeView;
