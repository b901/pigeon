import React from 'react';
import { StyleSheet, Pressable } from 'react-native';

interface IconButtonProps {
  icon: React.FC;
}

const IconButton: React.FC<IconButtonProps> = ({ icon: Icon }) => {
  return <Pressable>{Icon && <Icon />}</Pressable>;
};

const styles = StyleSheet.create({});

export default IconButton;
