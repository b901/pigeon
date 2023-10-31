import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Vibration,
  ImageBackground,
  Pressable,
  ActivityIndicator,
  NativeSyntheticEvent,
} from 'react-native';
import Realm from 'realm';
import { Camera, CameraType } from 'react-native-camera-kit';
import { useIsFocused, useNavigation } from '@react-navigation/native';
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

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { profile } = useProfile();
  const navigation = useNavigation<any>();
  const [scannedData, setScannedData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const cameraRef = useRef(null);
  const isFocused = useIsFocused(); // TODO: ispratiti ovo jer je ovo workaround za kameru da nece da skenira za redom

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
        createdAt: new Date(),
        ttl: 10,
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

  const renderCameraOrError = () => {
    return (
      <ImageBackground
        style={styles.rectangleContainer}
        source={require('~assets/images/cameraFrame.png')}>
        {loading ? (
          <ActivityIndicator size={'large'} color={colors.primaryBlue} />
        ) : (
          <View style={styles.cameraContainer}>
            {isFocused ? (
              <Camera
                style={styles.camera}
                ref={(ref: any) => (cameraRef.current = ref)}
                cameraType={CameraType.Back}
                scanBarcode={!loading}
                onReadCode={(event: NativeSyntheticEvent<any>) => {
                  event.persist();
                  if (event.nativeEvent.codeStringValue) {
                    Vibration.vibrate([500, 500, 500]);
                    setLoading(true);
                    setTimeout(() => {
                      setScannedData(event.nativeEvent.codeStringValue);
                    }, 2000);
                  }
                }}
              />
            ) : null}
          </View>
        )}
      </ImageBackground>
    );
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
  cameraContainer: {
    width: normalizeSize(195),
    height: normalizeSize(195),
    borderRadius: normalizeSize(10),
    overflow: 'hidden',
  },
});

export default GenerateQRCodeView;
