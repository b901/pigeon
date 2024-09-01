import React, { useCallback, useEffect, useState } from 'react';
import { View, StyleSheet, Image, Pressable, Platform } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import dayjs from 'dayjs';
import Carousel from 'react-native-reanimated-carousel';
import { checkFileType } from '~utils/strings';
import {
  ArchiveAttachment,
  AudioAttachment,
  DocumentAttachment,
  PlayAudioRecording,
  VideoAttachment,
  PauseAudioRecording,
  MessageSentTick,
  MessageReceivedTicks,
} from '~assets/icons';
import Spacer from '~components/Spacer';
import * as FileSystem from 'expo-file-system';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { useAudioRecordingPlayback } from '~providers/AudioRecordingPlaybackProvider';
import AudioMessageTimer from '~components/AudioMessageTimer';
import SliderWrapper from '~components/SliderWrapper';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';

type AttachmentWithMetadata = {
  id: string;
  data: {
    base64: string;
  };
  attachmentMetadata: {
    type?: string;
    fileName?: string;
    subType?: string;
    recordingDuration?: string;
  };
};

type MyBalloonProps = {
  message: any;
  isMyBalloon: boolean;
  audioRecorderPlayer: AudioRecorderPlayer;
  selectMessages: (messages: any[]) => void;
  selectedMessages: any[];
  selectedMessagesLength: number;
  read?: number;
};

const Balloon: React.FC<MyBalloonProps> = ({
  message,
  isMyBalloon,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  selectedMessagesLength,
  read,
}) => {
  const realm = useRealm();

  const createdTime = message.didCommMessage.created_time;
  const messageStatus = message.status;
  const textMessage = message.didCommMessage.body.textMessage;
  const attachments = message.didCommMessage.attachments;
  const attachmentsWithMetadata = message.didCommMessage.attachments.map(
    (attachment: any) => {
      return {
        id: attachment.id,
        data: attachment.data,
        attachmentMetadata: JSON.parse(attachment.description),
      };
    },
  );

  const [currentPosition, setCurrentPosition] = useState(0);

  const { audioPaused, setAudioPaused, playingAudioId, setPlayingAudioId } =
    useAudioRecordingPlayback();
  const [activeSlide, setActiveSlide] = useState(0);

  const attachmentsPresent = attachments.length > 0;

  const attachmentIsAudioRecording =
    attachmentsWithMetadata?.[0]?.attachmentMetadata?.subType ===
    'audioRecording';

  const audioId = attachmentIsAudioRecording ? attachments[0].id : null;
  const totalDuration =
    attachmentsWithMetadata?.[0]?.attachmentMetadata.recordingDuration;

  useEffect(() => {
    if (!isMyBalloon && messageStatus !== 'read') {
      realm.write(() => {
        const messageToUpdate = realm.objectForPrimaryKey(
          REALM_SCHEMA_NAMES.MESSAGE,
          message._id,
        );

        if (messageToUpdate) {
          messageToUpdate.status = 'read';
        }
      });
    }
  }, [isMyBalloon, message._id, messageStatus, realm]);

  const renderPagination = (total: number, currentIndex: number) => {
    return (
      <View
        style={[
          styles().paginationContainer,
          textMessage ? styles().paginationContainerWithCaption : null,
        ]}>
        {Array.from({ length: total }, (_, index) => (
          <View
            key={index}
            style={[
              styles().paginationDot,
              currentIndex === index
                ? styles().activePaginationDot
                : styles().inactivePaginationDot,
            ]}
          />
        ))}
      </View>
    );
  };

  const onSnapToItem = (idx: number) => {
    setActiveSlide(idx);
  };

  const switchedToRegularPress = selectedMessagesLength > 0;

  useEffect(() => {
    if (playingAudioId === audioId) {
      const listener = (e: any) => {
        setCurrentPosition(e.currentPosition);
        if (e.isFinished) {
          setCurrentPosition(0);
          setAudioPaused(undefined);
          setPlayingAudioId(null);
        }
      };

      audioRecorderPlayer.addPlayBackListener(listener);

      return () => {
        audioRecorderPlayer.removePlayBackListener();
      };
    } else {
      setCurrentPosition(0);
    }
  }, [
    playingAudioId,
    audioId,
    audioRecorderPlayer,
    setAudioPaused,
    setPlayingAudioId,
  ]);

  const startPlayingAudio = useCallback(async () => {
    audioRecorderPlayer.setSubscriptionDuration(0.01);
    if (playingAudioId !== audioId) {
      if (playingAudioId) {
        await audioRecorderPlayer.stopPlayer();
      }
      try {
        const audioBase64 =
          attachmentsWithMetadata?.[0]?.data.base64.split(',')[1];
        const audioUri = `${FileSystem.cacheDirectory}${attachmentsWithMetadata?.[0]?.id}.mp4`;

        await FileSystem.writeAsStringAsync(audioUri, audioBase64, {
          encoding: FileSystem.EncodingType.Base64,
        });

        setAudioPaused(false);
        setPlayingAudioId(audioId);

        await audioRecorderPlayer.startPlayer(audioUri);
        if (currentPosition > 0) {
          await audioRecorderPlayer.seekToPlayer(currentPosition);
        }
      } catch (error) {
        console.error('Error playing audio:', error);
        setCurrentPosition(0);
        setAudioPaused(undefined);
        setPlayingAudioId(null);
      }
    }
  }, [
    audioId,
    playingAudioId,
    audioRecorderPlayer,
    attachmentsWithMetadata,
    setAudioPaused,
    setPlayingAudioId,
    currentPosition,
  ]);

  const playPauseAudio = useCallback(async () => {
    if (playingAudioId === audioId) {
      if (!audioPaused) {
        await audioRecorderPlayer.pausePlayer();
        setAudioPaused(true);
      } else {
        audioRecorderPlayer.setSubscriptionDuration(0.01);
        await audioRecorderPlayer.resumePlayer();
        setAudioPaused(false);
      }
    }
  }, [
    audioId,
    playingAudioId,
    audioPaused,
    setAudioPaused,
    audioRecorderPlayer,
  ]);

  const onSeekComplete = async (value: number) => {
    setCurrentPosition(value);
    if (playingAudioId === audioId) {
      await audioRecorderPlayer.seekToPlayer(value);
    }
  };

  const renderAttachmentFileIcon = (
    attachmentType: string,
    lengthIsOne?: boolean,
  ) => {
    if (attachmentType === 'document') {
      return (
        <DocumentAttachment
          width={lengthIsOne ? 57 : 37.6}
          height={lengthIsOne ? 70 : 47}
        />
      );
    } else if (attachmentType === 'video') {
      return (
        <VideoAttachment
          width={lengthIsOne ? 57 : 37.6}
          height={lengthIsOne ? 70 : 47}
        />
      );
    } else if (attachmentType === 'audio') {
      return (
        <AudioAttachment
          width={lengthIsOne ? 57 : 37.6}
          height={lengthIsOne ? 70 : 47}
        />
      );
    } else if (attachmentType === 'archive') {
      return (
        <ArchiveAttachment
          width={lengthIsOne ? 57 : 37.6}
          height={lengthIsOne ? 70 : 47}
        />
      );
    }
  };

  const renderAttachment = (
    attachment: AttachmentWithMetadata,
    size?: { width: number; height: number },
    lengthIsOne?: boolean,
  ) => {
    const { attachmentMetadata, data } = attachment;
    const attachmentDimensions = size || { width: 250, height: 250 };

    const fileType = checkFileType(attachmentMetadata.type || '');

    if (fileType === 'image') {
      return (
        <Image
          source={{ uri: data.base64 }}
          style={styles(attachmentDimensions).imageAttachment}
        />
      );
    } else {
      return (
        <View style={styles(attachmentDimensions).fileAttachment}>
          {renderAttachmentFileIcon(fileType, lengthIsOne)}
          <Spacer distance={'h7'} vertical />
          <CustomText
            text={attachmentMetadata.fileName || ''}
            color={colors.white}
            variant={'h7'}
            weight={'regular'}
            ellipsizeMode={'middle'}
            numberOfLines={1}
          />
        </View>
      );
    }
  };

  const renderIcon = useCallback(() => {
    if (playingAudioId === audioId && !audioPaused) {
      return <PauseAudioRecording />;
    }
    return <PlayAudioRecording />;
  }, [playingAudioId, audioPaused, audioId]);

  const renderAudioButton = useCallback(() => {
    const isCurrentAudioPlaying = playingAudioId === audioId && !audioPaused;
    const isCurrentAudioPaused = playingAudioId === audioId && audioPaused;

    const onAudioButtonPress = async () => {
      if (isCurrentAudioPlaying || isCurrentAudioPaused) {
        await playPauseAudio();
      } else {
        await startPlayingAudio();
      }
    };

    return (
      <Pressable hitSlop={normalizeSize(20)} onPress={onAudioButtonPress}>
        {renderIcon()}
      </Pressable>
    );
  }, [
    playingAudioId,
    audioId,
    audioPaused,
    playPauseAudio,
    startPlayingAudio,
    renderIcon,
  ]);

  const renderAttachments = () => {
    const groups = [];
    for (let i = 0; i < attachmentsWithMetadata.length; i += 4) {
      groups.push(attachmentsWithMetadata.slice(i, i + 4));
    }

    const renderGroup = (group: Array<AttachmentWithMetadata>) => (
      <View style={styles().attachmentGrid}>
        {group.map((attachment: AttachmentWithMetadata, index: number) => (
          <View
            key={attachment.id}
            style={[
              styles().attachmentCell,
              (index >= 2 || attachments.length === 2) &&
                styles().attachmentCellMarginBottomZero,
            ]}>
            {renderAttachment(attachment, { width: 120, height: 120 })}
          </View>
        ))}
      </View>
    );

    if (!attachmentsPresent || attachmentIsAudioRecording) {
      return null;
    } else if (attachments.length === 1 && !attachmentIsAudioRecording) {
      return renderAttachment(attachmentsWithMetadata[0], undefined, true);
    } else if (attachments.length <= 4 && !attachmentIsAudioRecording) {
      return renderGroup(attachmentsWithMetadata);
    } else {
      return (
        <Carousel
          loop
          pagingEnabled
          style={styles().carousel}
          onSnapToItem={onSnapToItem}
          width={260}
          height={260}
          data={groups}
          renderItem={({ item }) => renderGroup(item)}
        />
      );
    }
  };

  const renderTextOrAudioRecording = () => {
    if (attachmentsPresent && attachmentIsAudioRecording) {
      return (
        <View style={styles().audioRecording}>
          {renderAudioButton()}
          <SliderWrapper
            style={styles().slider}
            minimumValue={0}
            maximumValue={totalDuration}
            value={currentPosition}
            minimumTrackTintColor={colors.darkestBlue}
            maximumTrackTintColor={colors.white}
            onSlidingComplete={onSeekComplete}
            thumbImage={require('~assets/images/seekThumb.png')}
            scaleIOS={0.35}
            scaleAndroid={1}
          />
          <AudioMessageTimer
            audioRecorderPlayer={audioRecorderPlayer}
            currentPosition={currentPosition}
            totalDuration={totalDuration}
          />
        </View>
      );
    } else if (
      attachmentsPresent &&
      !attachmentIsAudioRecording &&
      !textMessage
    ) {
      return null;
    }

    return (
      <View
        style={
          attachmentsPresent && textMessage && !attachmentIsAudioRecording
            ? styles().captionContainer
            : null
        }>
        <CustomText
          variant={'h6'}
          text={textMessage}
          weight={'regular'}
          color={isMyBalloon ? colors.white : colors.shadowBlue}
        />
      </View>
    );
  };

  const handleSelectMessage = () => {
    selectMessages({ ...message, canBeEdited: isMyBalloon });
  };

  const renderMessageStatus = () => {
    if (messageStatus === 'sent') {
      return (
        <>
          <MessageSentTick />
          <Spacer distance={'h7'} />
        </>
      );
    } else if (messageStatus === 'received') {
      return (
        <>
          <MessageReceivedTicks />
          <Spacer distance={'h7'} />
        </>
      );
    }

    return null;
  };

  const isSelected = selectedMessages.some(
    (selectedMessage: any) => selectedMessage._id === message._id,
  );

  const isAttachmentBalloon = attachmentsPresent && !attachmentIsAudioRecording;
  const isTextBalloon = !attachmentsPresent && textMessage;

  return (
    <Pressable
      style={[styles().container, isSelected && styles().selectedContainer]}
      delayLongPress={switchedToRegularPress ? 0 : 500}
      onLongPress={handleSelectMessage}>
      {isMyBalloon && (
        <View style={styles().dateContainer}>
          {renderMessageStatus()}
          <CustomText
            variant={'h5'}
            text={dayjs(createdTime).format('h:mm A')}
            weight={'medium'}
            color={colors.shadowBlue}
          />
        </View>
      )}
      <View
        style={[
          styles().balloon,
          isAttachmentBalloon && styles().balloonWithAttachments,
          isTextBalloon && styles().balloonTextContainer,
          isMyBalloon ? null : styles().theirBalloon,
        ]}>
        {renderAttachments()}
        {attachments.length > 4 &&
          renderPagination(Math.ceil(attachments.length / 4), activeSlide)}
        {renderTextOrAudioRecording()}
      </View>
      {!isMyBalloon && (
        <View style={styles().dateContainer}>
          <CustomText
            variant={'h5'}
            text={dayjs(createdTime).format('h:mm A')}
            weight={'medium'}
            color={colors.shadowBlue}
          />
        </View>
      )}
    </Pressable>
  );
};

const styles = (imageSize?: { width: number; height: number }) =>
  StyleSheet.create({
    container: {
      width: '100%',
      backgroundColor: colors.white,
      flexDirection: 'row',
      marginTop: normalizeSize(10),
      paddingHorizontal: normalizeSize(30),
      paddingVertical: normalizeSize(5),
      justifyContent: 'space-between',
    },
    selectedContainer: {
      backgroundColor: colors.primaryBlueOpacity35,
    },
    balloonWithAttachments: {
      paddingHorizontal: normalizeSize(10),
      paddingVertical: normalizeSize(10),
      alignItems: 'flex-start',
    },
    balloon: {
      maxWidth: normalizeSize(270),
      borderTopRightRadius: normalizeSize(20),
      borderTopLeftRadius: normalizeSize(20),
      borderBottomLeftRadius: normalizeSize(20),
      backgroundColor: colors.primaryBlue,
      paddingVertical: Platform.select({ ios: 0, android: normalizeSize(10) }),
      paddingHorizontal: normalizeSize(20),
    },
    balloonTextContainer: {
      paddingVertical: normalizeSize(10),
    },
    theirBalloon: {
      borderTopLeftRadius: 0,
      borderBottomRightRadius: normalizeSize(20),
      backgroundColor: colors.tertiaryBlue,
    },
    dateContainer: {
      alignItems: 'center',
      flexDirection: 'row',
    },
    captionContainer: {
      marginLeft: normalizeSize(15),
      paddingVertical: normalizeSize(10),
    },
    attachmentGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      width: normalizeSize(260),
    },
    attachmentCell: {
      width: normalizeSize(120),
      height: normalizeSize(120),
      marginBottom: normalizeSize(10),
      marginRight: normalizeSize(10),
    },
    attachmentCellMarginBottomZero: {
      marginBottom: 0,
    },
    paginationContainer: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
    },
    paginationContainerWithCaption: {
      marginBottom: -normalizeSize(10),
    },
    paginationDot: {
      width: normalizeSize(8),
      height: normalizeSize(8),
      borderRadius: normalizeSize(4),
      marginHorizontal: normalizeSize(4),
    },
    activePaginationDot: {
      backgroundColor: colors.white,
    },
    inactivePaginationDot: {
      borderColor: colors.white,
      borderWidth: 1,
    },
    carousel: {
      borderRadius: normalizeSize(15),
    },
    imageAttachment: {
      width: imageSize?.width,
      height: imageSize?.height,
      borderRadius: normalizeSize(15),
      backgroundColor: 'grey',
      justifyContent: 'center',
      alignItems: 'center',
    },
    fileAttachment: {
      width: imageSize?.width,
      height: imageSize?.height,
      borderRadius: normalizeSize(15),
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: colors.pigeonBlueOpacity60,
      paddingHorizontal: normalizeSize(20),
    },
    audioRecording: {
      flexDirection: 'row',
      width: '100%',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    slider: {
      flex: 1,
      marginHorizontal: Platform.select({ ios: 10, android: 0 }),
    },
  });

export default Balloon;
