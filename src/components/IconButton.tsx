import React from 'react';
import { Pressable } from 'react-native';

interface IconButtonProps {
  icon: React.FC;
}

const IconButton: React.FC<IconButtonProps> = ({ icon: Icon }) => {
  return <Pressable>{Icon && <Icon />}</Pressable>;
};

export default IconButton;
