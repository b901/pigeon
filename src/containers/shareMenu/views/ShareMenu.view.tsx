import React from 'react';
import { Platform, StyleSheet, KeyboardAvoidingView, View } from 'react-native';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { colors } from '~constants/colors';
import ContactsList from '~components/ContactsList';
import normalizeSize from '~utils/normalizeSize.ts';

const ShareMenu = () => {
  useChangeAndroidNavBarColor();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={normalizeSize(120)}>
      <View style={styles.contentContainer}>
        <ContactsList showSendCaption />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: colors.white,
  },
  contentContainer: {
    flex: 1,
  },
});

export default ShareMenu;
