import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import { Lock } from '~assets/icons';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import Avatar from '~components/Avatar';

const ChatHeaderComponent = ({ avatar, firstName, lastName }: any) => {
  return (
    <View style={styles.container}>
      <Avatar
        avatar={avatar}
        firstName={firstName}
        lastName={lastName}
        variant={'h1'}
      />
      <Spacer distance={'h6'} vertical />
      <CustomText
        variant={'h2'}
        text={`${firstName} ${lastName}`}
        weight={'medium'}
        color={colors.black}
      />
      <Spacer distance={'h6'} vertical />
      <View style={styles.statusContainer}>
        <CustomText
          variant={'h7'}
          text={'Online'}
          weight={'medium'}
          color={colors.shadowBlue}
        />
      </View>
      <Spacer distance={'h6'} vertical />
      <View style={styles.infoContainer}>
        <CustomText
          variant={'h7'}
          text={
            ' Messages are end-to-end encrypted. No one outside of this chat can read or listen to them.'
          }
          weight={'medium'}
          color={colors.shadowBlue}
          textAlign={'center'}
          icon={<Lock />}
        />
      </View>
      <Spacer distance={'h4'} vertical />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  avatar: {
    width: normalizeSize(104),
    height: normalizeSize(104),
  },
  statusContainer: {
    paddingHorizontal: normalizeSize(24),
    paddingVertical: normalizeSize(6),
    borderRadius: 50,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    paddingHorizontal: normalizeSize(30),
    paddingVertical: normalizeSize(10),
    borderRadius: normalizeSize(22),
    maxWidth: normalizeSize(285),
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    backgroundColor: colors.bluishWhiteLight,
    justifyContent: 'center',
  },
});

export default ChatHeaderComponent;
