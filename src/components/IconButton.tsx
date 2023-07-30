import React from 'react';
import { Pressable } from 'react-native';

interface IconButtonProps {
  icon: React.FC;
  onPress?: () => void;
  style?: any;
  disabled?: boolean;
}

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onPress,
  style,
  disabled,
}) => {
  return (
    <Pressable style={style} onPress={onPress} hitSlop={20} disabled={disabled}>
      {Icon && <Icon />}
    </Pressable>
  );
};

export default IconButton;
