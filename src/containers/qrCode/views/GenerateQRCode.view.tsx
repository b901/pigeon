import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import CustomText from '~components/CustomText';
import * as Brightness from 'expo-brightness';
import Spacer from '~components/Spacer';
import { postData } from '~utils/comm/rest';
import { BlueWarning, ReloadQRCode } from '~assets/icons';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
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
import { useIsFocused } from '@react-navigation/native';
import IconButton from '~components/IconButton';
import { useTranslation } from '~providers/LanguageSwitchProvider';
import { getData } from '~utils/asyncStorage.ts';
import { useQuery, useRealm } from '@realm/react';
import { Contact } from '~constants/schemas.ts';

const GenerateQRCodeView = () => {
  useChangeAndroidNavBarColor();
  const realm = useRealm();
  const isFocused = useIsFocused();
  const [profile, setProfile] = useState<any>(null);
  const [idToRenderAsQRCode, setIdToRenderAsQRCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  // TODO: Fix this deprecation
  const server = useQuery(Contact, contacts => {
    return contacts.filtered('isServer == true');
  })[0];

  const generateQrCode = useCallback(() => {
    setIdToRenderAsQRCode('');
    setError('');
    setLoading(true);

    const { did, publicKey, privateKey } = generatePeerDid();

    const connectionOfferId = generateNewUUID();

    if (server && profile) {
      const connectionOffer = {
        _id: connectionOfferId, // Used to update the pending contact (connection offer) status.
        myDid: did,
        theirDid: '',
        routingKeys: [`${server.theirDid}#key-1`],
        status: 'pending',
        isServer: false,
        ttl: 10,
      };

      const myDidData = {
        _id: did,
        publicKey: encodeUInt8ArrayToBase64String(publicKey),
        privateKey: encodeUInt8ArrayToBase64String(privateKey),
      };

      const connectionOfferMessage = {
        _id: connectionOfferId,
        connectionOfferId, // Used to update the pending contact (connection offer) status.
        did,
        didForServer: server.myDid,
        publicKey: encodeUInt8ArrayToBase64String(publicKey),
        displayName: profile.displayName,
        avatar: profile.avatar,
      };

      postData(SERVER_PATHS.CONNECTION_OFFER, connectionOfferMessage)
        .then(async id => {
          realm.write(() => {
            realm.create(REALM_SCHEMA_NAMES.CONTACT, connectionOffer);
          });
          realm.write(() => {
            realm.create(REALM_SCHEMA_NAMES.DID_DATA, myDidData);
          });

          setLoading(false);
          setIdToRenderAsQRCode(id);
        })
        .catch(e => {
          console.log(e);
          setError(e.message);
          setLoading(false);
        });
    }
  }, [profile, realm, server]);

  const renderLoadingOrQRCode = useCallback(() => {
    if (error) {
      return <IconButton icon={ReloadQRCode} onPress={generateQrCode} />;
    } else if (loading) {
      return <ActivityIndicator size={'large'} color={colors.primaryBlue} />;
    } else if (!loading && !error && idToRenderAsQRCode) {
      return <QRCode size={normalizeSize(180)} value={idToRenderAsQRCode} />;
    }
  }, [error, generateQrCode, idToRenderAsQRCode, loading]);

  useEffect(() => {
    getData(ASYNC_STORAGE_KEYS.PROFILE).then(profileData => {
      setProfile(profileData);
    });
  }, []);

  useEffect(() => {
    (async () => {
      const currentBrightness = await Brightness.getSystemBrightnessAsync();
      if (isFocused) {
        await Brightness.setBrightnessAsync(1);
      } else {
        await Brightness.setBrightnessAsync(currentBrightness);
      }
    })();
  }, [isFocused]);

  useEffect(() => {
    if (isFocused && !error) {
      generateQrCode();
    }

    if (!isFocused) {
      setError('');
      setIdToRenderAsQRCode('');
    }
  }, [isFocused, error, generateQrCode]);

  return (
    <View style={styles.container}>
      <Spacer distance={'h6'} vertical />
      <View style={styles.topText}>
        <CustomText
          variant={'h4'}
          text={t('generateQr.shareThisCode')}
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
          text={t('generateQr.singleCode')}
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
