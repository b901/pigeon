import React, { useState, useEffect, useCallback } from 'react';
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
import { useNavigation, useIsFocused } from '@react-navigation/native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import SCREENS from '~constants/screens';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import {
  encodeUInt8ArrayToBase64String,
  generateNewUUID,
  generatePeerDid,
} from '~utils/cryptographyHelpers';
import {
  ASYNC_STORAGE_KEYS,
  REALM_SCHEMA_NAMES,
  SERVER_PATHS,
} from '~constants/keys';
import { postData } from '~utils/comm/rest';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { getData } from '~utils/asyncStorage';
import { useQuery, useRealm } from '@realm/react';
import { Contact } from '~constants/schemas';

const ScanQrCodeView = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const isFocused = useIsFocused();
  const [profile, setProfile] = useState<any>(null);
  const navigation = useNavigation<any>();
  const [scannedData, setScannedData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const { t } = useTranslation();

  useEffect(() => {
    getData(ASYNC_STORAGE_KEYS.PROFILE).then(profileData => {
      setProfile(profileData);
    });
  }, []);

  const server = useQuery(Contact, contacts => {
    return contacts.filtered('isServer == true');
  })[0];

  const handleNavigation = useCallback(() => {
    navigation.jumpTo(SCREENS.GENERATE_QR_CODE);
  }, [navigation]);

  const handleReadCode = useCallback((event: NativeSyntheticEvent<any>) => {
    event.persist();
    if (event.nativeEvent.codeStringValue) {
      Vibration.vibrate([500, 500, 500]);
      setLoading(true);
      setTimeout(() => {
        setScannedData(event.nativeEvent.codeStringValue);
      }, 1000);
    }
  }, []);

  useEffect(() => {
    if (scannedData) {
      const { did, publicKey, privateKey } = generatePeerDid();

      const connectionAcceptanceId = generateNewUUID();
      const chatId = generateNewUUID();

      const connectionAcceptanceMessage = {
        connectionAcceptanceId,
        connectionOfferTempId: scannedData,
        did,
        chatId,
        didForServer: server.myDid,
        publicKey: encodeUInt8ArrayToBase64String(publicKey),
        ...profile,
      };

      postData(SERVER_PATHS.CONNECTION_ACCEPTANCE, connectionAcceptanceMessage)
        .then(async res => {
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
              createdAt: res.createdAt,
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

            realm.write(() => {
              realm.create(REALM_SCHEMA_NAMES.DID_DATA, myDidData);
            });
            realm.write(() => {
              realm.create(REALM_SCHEMA_NAMES.DID_DATA, theirDidData);
            });

            realm.write(() => {
              realm.create(REALM_SCHEMA_NAMES.CONTACT, connectionAcceptance);
            });

            const newChat = {
              _id: chatId,
              members: [connectionAcceptance._id],
              isNew: true,
              isMuted: false,
              isHidden: false,
              isPinned: false,
              isMarkedAsUnread: false,
            };

            realm.write(() => {
              realm.create(REALM_SCHEMA_NAMES.CHAT, newChat);
            });

            navigation.navigate(SCREENS.HOME);
          }
        })
        .catch(e => {
          console.log(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [navigation, profile, realm, scannedData, server.myDid, server.theirDid]);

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
                cameraType={CameraType.Back}
                scanBarcode={!loading}
                onReadCode={handleReadCode}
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
        text={t('scanQrCode.scanQrToConnect')}
        weight={'medium'}
        color={colors.black}
        textAlign={'center'}
      />
      <Spacer distance={'h7'} vertical />
      <View style={styles.infoDetailsContainer}>
        <CustomText
          variant={'h5'}
          text={t('scanQrCode.placeQrCode')}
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
          text={t('scanQrCode.letPeopleConnect')}
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
        />
        <Pressable onPress={handleNavigation}>
          <CustomText
            variant={'h4'}
            text={t('scanQrCode.generateYourQr')}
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

export default ScanQrCodeView;
