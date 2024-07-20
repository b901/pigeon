import React, { createContext, useContext, useState } from 'react';

const AudioRecordingPlaybackContext = createContext<any>(null);

const AudioRecordingPlaybackProvider: React.FC<any> = ({ children }) => {
  const [activeAudioRecording, setActiveAudioRecording] = useState<
    string | null
  >(null);
  const [audioPaused, setAudioPaused] = useState<boolean | undefined>();
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null); // New state to keep track of the currently playing audio ID

  return (
    <AudioRecordingPlaybackContext.Provider
      value={{
        activeAudioRecording,
        setActiveAudioRecording,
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
