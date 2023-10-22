import React from 'react';
import { View, StyleSheet } from 'react-native';
import CustomText from '~components/CustomText';
import normalizeSize from '~utils/normalizeSize';
import { colors } from '~constants/colors';
import IconButton from '~components/IconButton';
import { Cancel } from '~assets/icons';

const ReplyBox = () => {
  return (
    <View style={styles.container}>
      <View>
        <CustomText
          text={'Replying to Sara'}
          variant={'h6'}
          color={colors.midGray}
          weight={'regular'}
        />
        <CustomText
          text={'Mjau 😄'}
          variant={'h6'}
          color={colors.shadowBlue}
          weight={'regular'}
        />
      </View>
      <IconButton icon={Cancel} onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(68),
    backgroundColor: colors.tertiaryBlue,
    paddingHorizontal: normalizeSize(20),
    paddingTop: normalizeSize(13),
    paddingBottom: normalizeSize(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default ReplyBox;
