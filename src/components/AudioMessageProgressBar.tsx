import { View } from 'react-native';
import React from 'react';
import normalizeSize from '~utils/normalizeSize.ts';

type ProgressBarProps = {
  progress: number;
  totalDuration: number;
};

const AudioMessageProgressBar = ({
  progress,
  totalDuration,
}: ProgressBarProps) => {
  const width = (progress / totalDuration) * 100 + '%';

  return (
    <View style={styles.progressBarContainer}>
      <View style={[styles.progressBar, { width }]} />
    </View>
  );
};

const styles = {
  progressBarContainer: {
    flex: 1,
    height: 3,
    marginHorizontal: normalizeSize(10),
    backgroundColor: '#ccc',
  },
  progressBar: {
    height: 3,
    backgroundColor: 'blue',
  },
};

export default AudioMessageProgressBar;
