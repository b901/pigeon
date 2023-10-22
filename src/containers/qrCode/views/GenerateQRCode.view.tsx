import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { BlueWarning } from '~assets/icons';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { useProfile } from '~providers/ProfileProvider';
import { generatePeerDid } from '~utils/cryptographyHelpers';
import { useLoading } from '~providers/LoadingProvider';
import { QR_CODE_URL } from '@env';

const GenerateQRCodeView = () => {
  const { loading, setLoading } = useLoading();
  const [qrCodeData, setQrCodeData] = useState('');
  const { profile } = useProfile();
  useChangeAndroidNavBarColor();

  const qrCodeUrl = QR_CODE_URL || '';

  const { did, publicKey, privateKey } = generatePeerDid();

  useEffect(() => {
    // 1. Ovde cemo pozvati /qrCode rest poziv preko axios-a.
    // 2. U tom pozivu poslacemo JSON sa poljima avatar (base64 slika), display name, did, publicKey
    // 4. Svakih minut, generisacemo novi qr kod, ako smo i dalje na ovom ekranu
    // 5. Taj _id ce da bude renderovan kao QR kod koji se skenira
  }, []);

  return (
    <View style={styles.container}>
      <Spacer distance={'h6'} vertical />
      <View style={styles.topText}>
        <CustomText
          variant={'h4'}
          text={'Share this code with person you are trying to connect'}
          weight={'medium'}
          color={colors.black}
          textAlign={'center'}
        />
      </View>
      <Spacer distance={'h3'} vertical />
      <View style={styles.qrCodeContainer}>
        <QRCode
          size={normalizeSize(180)}
          value={JSON.stringify(profile.displayName)}
        />
      </View>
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
