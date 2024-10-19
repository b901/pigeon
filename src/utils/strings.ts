import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import {
  imageMimeTypes,
  videoMimeTypes,
  audioMimeTypes,
  archiveMimeTypes,
  documentMimeTypes,
} from '~constants/mimeTypes';

dayjs.extend(relativeTime);

export const checkFileType = (mimeType: string): string => {
  if (imageMimeTypes.includes(mimeType)) {
    return 'image';
  } else if (videoMimeTypes.includes(mimeType)) {
    return 'video';
  } else if (audioMimeTypes.includes(mimeType)) {
    return 'audio';
  } else if (archiveMimeTypes.includes(mimeType)) {
    return 'archive';
  } else if (documentMimeTypes.includes(mimeType)) {
    return 'document';
  } else {
    return 'unknown';
  }
};

export const convertToKiloBytes = (bytes: number): string => {
  return `${Math.round(bytes / 1024)} kB`;
};

export const formatDate = (date: string) => {
  const now = dayjs();
  const inputDate = dayjs(date);
  const diffHours = now.diff(inputDate, 'hour');

  if (diffHours < 24) {
    return inputDate.format('HH:mm');
  } else {
    return inputDate.format('D.M.YY');
  }
};
