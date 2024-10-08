import React, { useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import ContactsList from '~components/ContactsList';
import CustomText from '~components/CustomText';

const HeaderTitle = () => {
  return (
    <CustomText
      text={'New Chat'}
      variant={'h4'}
      color={colors.black}
      weight={'medium'}
    />
  );
};

const ContactsView = () => {
  useChangeAndroidNavBarColor();

  return (
    <View style={styles.container}>
      <ContactsList HeaderTitle={HeaderTitle} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
});

export default ContactsView;
