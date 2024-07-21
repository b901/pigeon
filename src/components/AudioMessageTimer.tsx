import CustomText from '~components/CustomText.tsx';
import { colors } from '~constants/colors.ts';
import React from 'react';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';

type TimerProps = {
  totalDuration: number;
  currentPosition: number | string;
  audioRecorderPlayer: AudioRecorderPlayer;
};

const AudioMessageTimer = ({
  totalDuration,
  currentPosition,
  audioRecorderPlayer,
}: TimerProps) => {
  let remainingTime;
  let formattedTime;

  if (typeof currentPosition === 'number') {
    remainingTime = totalDuration - currentPosition;
    formattedTime = audioRecorderPlayer.mmss(Math.floor(remainingTime / 1000));
  } else {
    formattedTime = currentPosition;
  }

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
