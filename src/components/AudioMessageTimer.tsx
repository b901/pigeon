import CustomText from '~components/CustomText.tsx';
import { colors } from '~constants/colors.ts';
import React from 'react';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

type TimerProps = {
  totalDuration: number;
  currentPosition: number;
  audioRecorderPlayer: AudioRecorderPlayer;
};

const AudioMessageTimer = ({
  totalDuration,
  currentPosition,
  audioRecorderPlayer,
}: TimerProps) => {
  const remainingTime = totalDuration - currentPosition;
  const formattedTime = audioRecorderPlayer.mmss(
    Math.floor(remainingTime / 1000),
  );

  return (
    <CustomText
      text={formattedTime}
      color={colors.white}
      variant={'h7'}
      weight={'regular'}
    />
  );
};

export default AudioMessageTimer;
