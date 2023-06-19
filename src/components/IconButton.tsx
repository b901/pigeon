import React from 'react';
import { Pressable } from 'react-native';

interface IconButtonProps {
  icon: React.FC;
  onPress?: () => void;
}

const IconButton: React.FC<IconButtonProps> = ({ icon: Icon, onPress }) => {
  return <Pressable onPress={onPress}>{Icon && <Icon />}</Pressable>;
};

export default IconButton;
