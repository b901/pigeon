import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import Avatar from '~components/Avatar';
import normalizeSize from '~utils/normalizeSize';
import Button from '~components/Button';
import LinearGradient from 'react-native-linear-gradient';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const ConnectionInvitationSent = () => {
  useChangeAndroidNavBarColor(colors.paleBlue);

  return (
    <View style={styles.container}>
      <CustomText
        variant={'h4'}
        text={'Sending connection...'}
        weight={'regular'}
        color={colors.lightBlueGray}
        textAlign={'center'}
        customStyle={styles.sendingConnectionText}
      />
      <Avatar
        avatar={require('~assets/images/sara.png')}
        firstName={'Sara'}
        lastName={'Koprivica'}
        variant={'h0'}
        customStyle={styles.avatar}
      />
      <CustomText
        variant={'h1.5'}
        text={'Sara Koprivica'}
        weight={'medium'}
        color={colors.black}
        textAlign={'center'}
        customStyle={styles.nameText}
      />
      <CustomText
        variant={'h5'}
        text={
          'You sent a connection invitation to John. Nothing to do here for now, you will get notified once they accept it.'
        }
        weight={'regular'}
        color={colors.lightBlueGray}
        textAlign={'center'}
        customStyle={styles.infoText}
      />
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

export default ConnectionInvitationSent;
