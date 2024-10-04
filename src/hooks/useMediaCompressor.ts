import { useState, useCallback } from 'react';
import * as FileSystem from 'expo-file-system';
import {
  FFmpegKit,
  FFmpegKitConfig,
  ReturnCode,
} from 'ffmpeg-kit-react-native';

type CompressionResult = {
  base64: string | null;
  success: boolean;
};

const useMediaCompressor = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const setupFFmpeg = useCallback(() => {
    FFmpegKitConfig.enableLogCallback(log => {
      // For debugging purposes
      console.log(`[FFmpeg][Log] ${log.getMessage()}`);
    });
    FFmpegKitConfig.enableStatisticsCallback(stats => {
      // Optional: Implement progress tracking if needed
      // Example:
      // console.log(`Frame: ${stats.getVideoFrameNumber()} FPS: ${stats.getVideoFps()}`);
    });
  }, []);

  const getExtension = useCallback(
    (mimeType?: string, uri?: string): string => {
      if (mimeType) {
        const parts = mimeType.split('/');
        const ext = parts[1];
        if (ext && ext !== '*') {
          return ext;
        }
      }
      if (uri) {
        const extension = uri.split('.').pop()?.toLowerCase();
        if (extension && extension !== '*') {
          return extension;
        }
      }

      console.warn('Unable to determine file extension. Defaulting to "out".', {
        mimeType,
        uri,
      });
      return 'out';
    },
    [],
  );

  const executeCommand = useCallback(
    async (command: string): Promise<boolean> => {
      setIsLoading(true);
      setError(null);
      setupFFmpeg();

      try {
        console.log('Executing FFmpeg command:', command);
        const session = await FFmpegKit.execute(command);
        const returnCode = await session.getReturnCode();

        if (ReturnCode.isSuccess(returnCode)) {
          setIsLoading(false);
          return true;
        } else {
          const failStackTrace = await session.getFailStackTrace();
          console.error('Compression Failed:', failStackTrace);
          setError('Compression failed.');
          setIsLoading(false);
          return false;
        }
      } catch (err) {
        console.error('Compression Error:', err);
        setError('An error occurred during compression.');
        setIsLoading(false);
        return false;
      }
    },
    [setupFFmpeg],
  );

  const compressMedia = useCallback(
    async (
      inputPath: string,
      mimeType?: string,
    ): Promise<CompressionResult> => {
      if (!inputPath) {
        console.error('compressMedia called with undefined inputPath');
        setError('Invalid input path.');
        return { base64: null, success: false };
      }

      console.log(
        'compressMedia called with inputPath:',
        inputPath,
        'mimeType:',
        mimeType,
      );

      // Sanitize the input path by removing query parameters
      const sanitizedInputPath = inputPath.split('?')[0];

      console.log('Sanitized Input Path:', sanitizedInputPath);

      const extension = getExtension(mimeType, sanitizedInputPath);
      const outputPathWithScheme = `${
        FileSystem.cacheDirectory
      }compressed_${Date.now()}.${extension}`;

      console.log('Output Path With Scheme:', outputPathWithScheme);

      // Validate if the input file exists
      const inputFileInfo = await FileSystem.getInfoAsync(sanitizedInputPath);
      if (!inputFileInfo.exists) {
        console.error('Input file does not exist at path:', sanitizedInputPath);
        setError('Input file does not exist.');
        return { base64: null, success: false };
      }

      let command = '';

      if (mimeType?.startsWith('image/')) {
        // For single images, use -frames:v 1 to specify single frame output
        command = `-i "${sanitizedInputPath}" -vf "scale=iw*0.5:ih*0.5" -q:v 5 -frames:v 1 "${outputPathWithScheme}"`;
        console.log('Constructed FFmpeg Command for Image:', command);
      } else if (mimeType?.startsWith('video/')) {
        // Compress video
        command = `-i "${sanitizedInputPath}" -vcodec h264 -b:v 1000k -acodec aac -b:a 128k "${outputPathWithScheme}"`;
        console.log('Constructed FFmpeg Command for Video:', command);
      } else if (mimeType?.startsWith('audio/')) {
        // Compress audio
        command = `-i "${sanitizedInputPath}" -codec:a libmp3lame -b:a 128k "${outputPathWithScheme}"`;
        console.log('Constructed FFmpeg Command for Audio:', command);
      } else {
        console.error('Unsupported MIME type:', mimeType);
        setError('Unsupported MIME type.');
        return { base64: null, success: false };
      }

      const success = await executeCommand(command);

      if (success) {
        try {
          const fileBase64 = await FileSystem.readAsStringAsync(
            outputPathWithScheme,
            {
              encoding: FileSystem.EncodingType.Base64,
            },
          );

          await FileSystem.deleteAsync(outputPathWithScheme, {
            idempotent: true,
          });

          const dataUri = mimeType
            ? `data:${mimeType};base64,${fileBase64}`
            : `data:application/octet-stream;base64,${fileBase64}`;

          return { base64: dataUri, success: true };
        } catch (readError) {
          console.error('Read File Error:', readError);
          setError('Failed to read compressed file.');
          return { base64: null, success: false };
        }
      }
      return { base64: null, success: false };
    },
    [executeCommand, getExtension],
  );

  return { compressMedia, isLoading, error };
};

export default useMediaCompressor;
