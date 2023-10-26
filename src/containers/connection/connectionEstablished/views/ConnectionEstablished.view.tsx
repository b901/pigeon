import React, { useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import Avatar from '~components/Avatar';
import normalizeSize from '~utils/normalizeSize';
import Button from '~components/Button';
import LinearGradient from 'react-native-linear-gradient';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { useWallet } from '~providers/WalletProvider';
import { useSocketConnection } from '~providers/SocketConnectionProvider';
import { useProfile } from '~providers/ProfileProvider';
import { useNavigation } from '@react-navigation/native';

const ConnectionEstablished = () => {
  useChangeAndroidNavBarColor(colors.paleBlue);
  const { walletRead, walletWrite, walletReady } = useWallet();
  const { socket, isSocketConnectionEstablished } = useSocketConnection();
  const { profile } = useProfile();
  const navigation = useNavigation<any>();

  useEffect(() => {}, []);

  const renderLoadingOrData = () => {};

  return (
    <View style={styles.container}>
      <Button label={'Done'} onPress={() => {}} primary style={styles.button} />
      <LinearGradient
        pointerEvents={'none'}
        colors={[colors.white, colors.paleBlue]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: normalizeSize(60),
  },
  sendingConnectionText: {
    marginBottom: normalizeSize(65),
  },
  avatar: {
    marginBottom: normalizeSize(33),
  },
  nameText: {
    marginBottom: normalizeSize(45),
  },
  infoText: {
    marginBottom: normalizeSize(55),
  },
  button: {
    width: normalizeSize(175),
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '100%',
    zIndex: -1,
  },
});

export default ConnectionEstablished;
