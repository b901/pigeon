import React, { createContext, useContext, useState } from 'react';

const AudioRecordingPlaybackContext = createContext<any>(null);

const AudioRecordingPlaybackProvider: React.FC<any> = ({ children }) => {
  const [audioPaused, setAudioPaused] = useState<boolean | undefined>();
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  return (
    <AudioRecordingPlaybackContext.Provider
      value={{
        audioPaused,
        setAudioPaused,
        playingAudioId,
        setPlayingAudioId,
      }}>
      {children}
    </AudioRecordingPlaybackContext.Provider>
  );
};

export const useAudioRecordingPlayback = () =>
  useContext(AudioRecordingPlaybackContext);

export default AudioRecordingPlaybackProvider;
