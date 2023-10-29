import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Vibration,
  ImageBackground,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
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
import {
  Camera,
  useCameraDevice,
  useCameraPermission,
  useCodeScanner,
} from 'react-native-vision-camera';

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const { hasPermission, requestPermission } = useCameraPermission();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { profile } = useProfile();
  const navigation = useNavigation<any>();
  const [scannedData, setScannedData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const handleCameraPermissions = async () => {
      // TODO: Proci ove korake:
      //     1. First time opening the app, hasPermission is false. Call requestPermission() now.
      //     2. User already granted permission, hasPermission is true. Continue with using the <Camera> view.
      //     3. User explicitly denied permission, hasPermission is false and requestPermission() will return false.
      //        Tell the user that he needs to grant Camera Permission, potentially by using the Linking API to open the App Settings.
      if (!hasPermission) {
        await requestPermission();
      }
    };

    handleCameraPermissions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasPermission]);

  useEffect(() => {
    if (scannedData && walletReady && isSocketConnectionEstablished) {
      const { did, publicKey, privateKey } = generatePeerDid();

      const connectionAcceptanceId = new Realm.BSON.UUID().toString();

      const connectionAcceptance = {
        _id: connectionAcceptanceId,
        myDid: did,
        theirDid: '',
        myPublicKey: encodeUInt8ArrayToBase64String(publicKey),
        theirPublicKey: '',
        privateKey: encodeUInt8ArrayToBase64String(privateKey),
        status: 'pending',
        isServer: false,
      };

      walletWrite(REALM_SCHEMA_NAMES.CONTACT, connectionAcceptance);

      const didForServer = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0].myDid;

      const handshakeMessage = {
        connectionAcceptanceId,
        connectionOfferTempId: scannedData,
        did,
        didToSocketMapKey: didForServer,
        publicKey: encodeUInt8ArrayToBase64String(publicKey),
        ...profile,
      };

      socket
        .timeout(1000)
        .emit(MESSAGE_TYPES.CLIENT_HANDSHAKE_ACCEPT, handshakeMessage, () => {
          setLoading(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, scannedData, isSocketConnectionEstablished]);

  const device = useCameraDevice('back', {
    physicalDevices: ['telephoto-camera'],
  });
  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: codes => {
      console.log(codes);
      if (!loading && codes?.[0]?.value) {
        Vibration.vibrate([500, 500, 500]);
        setLoading(true);
        setTimeout(() => {
          setScannedData(codes[0].value);
        }, 2000);
      }
    },
  });

  const renderCameraOrError = () => {
    // TODO: Prikazati gresku ako kamera nije dostupna.
    // TODO: Videti da li ce biti fix za crash prilikom unmount-a kamere.
    if (device) {
      return (
        <ImageBackground
          style={styles.rectangleContainer}
          source={require('~assets/images/cameraFrame.png')}>
          {loading ? (
            <View style={styles.activityIndicatorContainer}>
              <ActivityIndicator size={'large'} color={colors.primaryBlue} />
            </View>
          ) : null}
          <Camera
            style={styles.camera}
            device={device}
            isActive={!loading}
            codeScanner={codeScanner}
          />
        </ImageBackground>
      );
    }
  };

  return (
    <View style={styles.container}>
      <Spacer distance={'h6'} vertical />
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
      <Spacer distance={'h3'} vertical />
      {renderCameraOrError()}
      <Spacer distance={'h3'} vertical />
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
  },
  rectangleContainer: {
    width: normalizeSize(250),
    height: normalizeSize(250),
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoDetailsContainer: {
    maxWidth: normalizeSize(300),
  },
  activityIndicatorContainer: {
    position: 'absolute',
    zIndex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    width: normalizeSize(200),
    height: normalizeSize(200),
  },
});

export default GenerateQRCodeView;
