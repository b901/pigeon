import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import Avatar from '~components/Avatar';
import normalizeSize from '~utils/normalizeSize';
import Button from '~components/Button';
import LinearGradient from 'react-native-linear-gradient';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';

const ConnectionInvitationReceived = () => {
  useChangeAndroidNavBarColor(colors.paleBlue);

  return (
    <View style={styles.container}>
      <CustomText
        variant={'h4'}
        text={'New connection'}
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
        text={'Would like to connect with you'}
        weight={'regular'}
        color={colors.lightBlueGray}
        textAlign={'center'}
        customStyle={styles.infoText}
      />
      <View style={styles.buttonsContainer}>
        <Button
          label={'Accept'}
          onPress={() => {}}
          primary
          style={styles.button}
        />
        <Button
          label={'Ignore'}
          onPress={() => {}}
          secondary
          style={styles.button}
        />
      </View>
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
    width: normalizeSize(145),
  },
  gradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '100%',
    zIndex: -1,
  },
  buttonsContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: normalizeSize(37),
    justifyContent: 'space-between',
  },
});

export default ConnectionInvitationReceived;
