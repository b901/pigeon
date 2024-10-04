import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '~constants/colors';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import ContactsList from '~components/ContactsList';

const ContactsView = () => {
  useChangeAndroidNavBarColor();

  return (
    <View style={styles.container}>
      <ContactsList />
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
