import React from 'react';
import { View, StyleSheet, useWindowDimensions } from 'react-native';
import Button from '~components/Button';
import CustomText from '~components/CustomText';
import { BlueWarning } from '~assets/icons';
import { footerHeight, headerHeight } from '~constants/sizes';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';
import { useNavigation } from '@react-navigation/native';
import SCREENS from '~constants/screens.ts';

type ChatListEmptyComponentProps = {
  retryHandshake?: () => void;
  handshakeError?: string;
};

const ChatListEmptyComponent = ({
  retryHandshake,
  handshakeError,
}: ChatListEmptyComponentProps) => {
  const navigation = useNavigation<any>();
  const { height } = useWindowDimensions();

  const handleStartChatting = () => {
    navigation.navigate(SCREENS.CONTACTS_TAB_NAVIGATOR);
  };

  return (
    <View style={styles(height).container}>
      <BlueWarning />
      <Spacer distance={'h6'} vertical />
      <View style={styles(height).textContainer}>
        <CustomText
          variant={'h4'}
          text={'You currently have no active conversations.'}
          weight={'medium'}
          color={colors.black}
          textAlign={'center'}
        />
        <Spacer distance={'h6'} vertical />
        <CustomText
          variant={'h5'}
          text={'Connect with your friend and start chatting securely.'}
          weight={'regular'}
          color={colors.darkGray}
          textAlign={'center'}
        />
      </View>
      <Spacer distance={'h2'} vertical />
      <Button onPress={handleStartChatting} ternary label={'Start chatting'} />
    </View>
  );
};

const styles = (height: number) => {
  return StyleSheet.create({
    container: {
      width: '100%',
      height: normalizeSize(height - footerHeight - headerHeight - 100),
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
    },
    textContainer: {
      alignItems: 'center',
      justifyContent: 'center',
      maxWidth: normalizeSize(300),
    },
  });
};

export default ChatListEmptyComponent;
