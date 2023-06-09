import React from 'react';
import { View, StyleSheet } from 'react-native';

interface NotificationFieldProps {
  Text?: React.JSX.Element;
  Icon?: React.JSX.Element;
}

const NotificationField: React.FC<NotificationFieldProps> = ({
  Text,
  Icon,
}) => {
  return (
    <View style={styles.container}>
      {Icon}
      {Text}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default NotificationField;
