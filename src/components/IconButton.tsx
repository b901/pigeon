import React from 'react';
import { Pressable } from 'react-native';

interface IconButtonProps {
  icon: React.FC;
  onPress?: () => void;
  style?: any;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onPress,
  style,
}) => {
  return (
    <Pressable style={style} onPress={onPress} hitSlop={20}>
      {Icon && <Icon />}
    </Pressable>
  );
};

export default IconButton;
