import { DimensionValue, View } from 'react-native';
import React from 'react';
import normalizeSize from '~utils/normalizeSize.ts';
import { colors } from '~constants/colors.ts';

type ProgressBarProps = {
  progress: number;
  totalDuration: number;
};

const AudioMessageProgressBar = ({
  progress,
  totalDuration,
}: ProgressBarProps) => {
  const width = `${(progress / totalDuration) * 100}%` as DimensionValue;

  return (
    <View style={styles().progressBarContainer}>
      <View style={[styles().progressBar, styles(width).dynamicProgressBar]} />
    </View>
  );
};

const styles = (width?: number | DimensionValue) => ({
  progressBarContainer: {
    flex: 1,
    height: 3,
    marginHorizontal: normalizeSize(10),
    backgroundColor: colors.lightBlueGray,
  },
  progressBar: {
    height: 3,
    backgroundColor: colors.primaryBlueDark,
  },
  dynamicProgressBar: {
    width,
  },
});

export default AudioMessageProgressBar;
