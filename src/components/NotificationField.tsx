import React from 'react';
import { View, StyleSheet } from 'react-native';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';

interface NotificationFieldProps {
  text?: React.FC;
  icon?: React.FC;
}

const NotificationField: React.FC<NotificationFieldProps> = ({
  text: Text,
  icon: Icon,
}) => {
  return (
    <View style={styles.container}>
      {Icon && <Icon />}
      {Icon && <Spacer distance={'h5.5'} vertical />}
      {Text && <Text />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    maxWidth: normalizeSize(300),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default NotificationField;
