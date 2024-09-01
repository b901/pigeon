import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

export const checkFileType = (mimeType: string): string => {
  if (mimeType.startsWith('image/')) {
    return 'image';
  } else if (mimeType.startsWith('video/')) {
    return 'video';
  } else if (mimeType.startsWith('audio/')) {
    return 'audio';
  } else if (
    [
      'application/zip',
      'application/x-rar-compressed',
      'application/x-7z-compressed',
      'application/x-tar',
      'application/x-bzip',
      'application/x-bzip2',
    ].includes(mimeType)
  ) {
    return 'archive';
  } else if (
    [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ].includes(mimeType)
  ) {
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
  const diffDays = now.diff(inputDate, 'day');

  if (diffHours < 24) {
    return inputDate.format('h:mm A');
  } else if (diffDays === 1) {
    return 'Yesterday';
  } else {
    return inputDate.format('DD-MM-YYYY');
  }
};
