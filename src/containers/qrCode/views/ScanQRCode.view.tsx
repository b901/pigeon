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
import { Camera, CameraType } from 'react-native-camera-kit';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import SCREENS from '~constants/screens';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useProfile } from '~providers/ProfileProvider';
import {
  encodeUInt8ArrayToBase64String,
  generateNewUUID,
  generatePeerDid,
} from '~utils/cryptographyHelpers';
import { REALM_SCHEMA_NAMES, SERVER_PATHS } from '~constants/keys';
import { useWallet } from '~providers/WalletProvider';
import { postData } from '~utils/comm/rest';
import { useTranslation } from '~providers/LanguageSwitchProvider';




const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { profile } = useProfile();
  const navigation = useNavigation<any>();
  const [scannedData, setScannedData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const cameraRef = useRef(null);
  const isFocused = useIsFocused(); // TODO: Re-check this workaround for camera not being able to scan in succession.
const { t } = useTranslation();
  useEffect(() => {
    if (scannedData && walletReady) {
      const { did, publicKey, privateKey } = generatePeerDid();

      const connectionAcceptanceId = generateNewUUID();

      const server = walletRead({
        schema: REALM_SCHEMA_NAMES.CONTACT,
        filtered: 'isServer == true',
      })[0];

      const connectionAcceptanceMessage = {
        connectionAcceptanceId,
        connectionOfferTempId: scannedData,
        did,
        didForServer: server.myDid,
        publicKey: encodeUInt8ArrayToBase64String(publicKey),
        ...profile,
      };

      postData(SERVER_PATHS.CONNECTION_ACCEPTANCE, connectionAcceptanceMessage)
        .then(res => {
          if (res) {
            const connectionAcceptance = {
              _id: connectionAcceptanceId,
              myDid: did,
              theirDid: res.did,
              routingKeys: [`${server.theirDid}#key-1`],
              status: 'connected',
              isServer: false,
              isNew: true,
              displayName: res.displayName,
              avatar: res.avatar,
            };

            const myDidData = {
              _id: did,
              publicKey: encodeUInt8ArrayToBase64String(publicKey),
              privateKey: encodeUInt8ArrayToBase64String(privateKey),
            };

            const theirDidData = {
              _id: res.did,
              publicKey: res.publicKey,
            };

            walletWrite(REALM_SCHEMA_NAMES.DID_DATA, myDidData);
            walletWrite(REALM_SCHEMA_NAMES.DID_DATA, theirDidData);

            const writtenContact = walletWrite(
              REALM_SCHEMA_NAMES.CONTACT,
              connectionAcceptance,
            );

            const newChat = {
              _id: generateNewUUID(),
              members: [writtenContact._id],
              isNew: true,
              isMuted: false,
              isHidden: false,
              isPinned: false,
              isMarkedAsUnread: false,
            };

            walletWrite(REALM_SCHEMA_NAMES.CHAT, newChat);

            setLoading(false);

            navigation.navigate(SCREENS.HOME);
          }
        })
        .catch(e => {
          console.log(e);
          setLoading(false);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [walletReady, scannedData]);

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
        text={t('Scan QR code to connect')}
        weight={'medium'}
        color={colors.black}
        textAlign={'center'}
      />
      <Spacer distance={'h7'} vertical />
      <View style={styles.infoDetailsContainer}>
        <CustomText
          variant={'h5'}
          text={t(
            'Place the QR code inside the area and scanning will start automatically',
          )}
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
          text={t('Let people connect to you?')}
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
        />
        <Pressable onPress={() => navigation.jumpTo(SCREENS.GENERATE_QR_CODE)}>
          <CustomText
            variant={'h4'}
            text={t('Generate your QR code here.')}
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
