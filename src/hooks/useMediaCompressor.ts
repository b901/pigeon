import { useState, useCallback } from 'react';
import * as FileSystem from 'expo-file-system';
import {
  Image,
  Video,
  Audio,
} from 'react-native-compressor';

type CompressionResult = {
  base64: string | null;
  success: boolean;
};

const useMediaCompressor = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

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

      // Validate if the input file exists
      const inputFileInfo = await FileSystem.getInfoAsync(sanitizedInputPath);
      if (!inputFileInfo.exists) {
        console.error('Input file does not exist at path:', sanitizedInputPath);
        setError('Input file does not exist.');
        return { base64: null, success: false };
      }

      setIsLoading(true);
      setError(null);

      try {
        let compressedPath: string;

        if (mimeType?.startsWith('image/')) {
          console.log('Compressing image with react-native-compressor');
          compressedPath = await Image.compress(sanitizedInputPath, {
            quality: 0.5,
            maxWidth: 1920,
            output: 'jpg',
          });
        } else if (mimeType?.startsWith('video/')) {
          console.log('Compressing video with react-native-compressor');
          compressedPath = await Video.compress(sanitizedInputPath, {
            compressionMethod: 'auto',
            maxSize: 640,
          });
        } else if (mimeType?.startsWith('audio/')) {
          console.log('Compressing audio with react-native-compressor');
          compressedPath = await Audio.compress(sanitizedInputPath, {
            quality: 'medium',
            bitrate: 128000,
          });
        } else {
          console.error('Unsupported MIME type:', mimeType);
          setError('Unsupported MIME type.');
          setIsLoading(false);
          return { base64: null, success: false };
        }

        console.log('Compressed file path:', compressedPath);

        // Read the compressed file as base64
        const fileBase64 = await FileSystem.readAsStringAsync(compressedPath, {
          encoding: FileSystem.EncodingType.Base64,
        });

        // Clean up the compressed file
        await FileSystem.deleteAsync(compressedPath, {
          idempotent: true,
        });

        const dataUri = mimeType
          ? `data:${mimeType};base64,${fileBase64}`
          : `data:application/octet-stream;base64,${fileBase64}`;

        setIsLoading(false);
        return { base64: dataUri, success: true };
      } catch (err) {
        console.error('Compression Error:', err);
        setError('An error occurred during compression.');
        setIsLoading(false);
        return { base64: null, success: false };
      }
    },
    [],
  );

  return { compressMedia, isLoading, error };
};

export default useMediaCompressor;
