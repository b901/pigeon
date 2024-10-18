import React, { useCallback, useEffect, useState, useMemo } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Pressable,
  Platform,
  Linking,
  Alert,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import BouncyCheckbox from 'react-native-bouncy-checkbox';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import CustomText from '~components/CustomText';
import ReactionBox from '~components/ReactionBox';
import ReactionSelector from '~components/ReactionSelector';
import ReplyBalloon from '~components/ReplyBalloon';
import FileViewer from 'react-native-file-viewer';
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
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { useAudioRecordingPlayback } from '~providers/AudioRecordingPlaybackProvider';
import AudioMessageTimer from '~components/AudioMessageTimer';
import SliderWrapper from '~components/SliderWrapper';
import { useRealm } from '@realm/react';
import { REALM_SCHEMA_NAMES } from '~constants/keys';
import { formatDate } from '~utils/strings';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';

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

type BalloonProps = {
  message: any;
  isMyBalloon: boolean;
  audioRecorderPlayer: AudioRecorderPlayer;
  selectMessages: (messages: any[]) => void;
  selectedMessages: any[];
  setRepliedToMessage: (
    message: {
      repliedToMessageId: string;
      textMessage: string;
      chatMember: string;
    } | null,
  ) => void;
  chatMember: any;
  scrollToMessage: (index: string) => void;
  shouldHighlight: boolean;
  setMessageIdToOpenReactionBox: (messageId: string) => void;
  shouldOpenReactionBox: boolean;
  messageIdToOpenReactionBox: string;
  onLayout?: (height: number) => void;
  handleOpenImageViewModal: ([{ uri }]: [{ uri: string }]) => void;
};

const SWIPE_THRESHOLD = 100;

const Balloon: React.FC<BalloonProps> = ({
  message,
  isMyBalloon,
  audioRecorderPlayer,
  selectMessages,
  selectedMessages,
  setRepliedToMessage,
  chatMember,
  scrollToMessage,
  shouldHighlight,
  setMessageIdToOpenReactionBox,
  shouldOpenReactionBox,
  messageIdToOpenReactionBox,
  onLayout,
  handleOpenImageViewModal,
}) => {
  const realm = useRealm();
  const [activeSlide, setActiveSlide] = useState(0);
  const translateX = useSharedValue(0);

  const chatMemberName = chatMember?.displayName;
  const repliedToMessage = message.didCommMessage.body.repliedToMessage;
  const createdTime = message.didCommMessage.created_time;
  const messageStatus = message.status;
  const textMessage = message.didCommMessage.body.textMessage;
  const attachments = message.didCommMessage.attachments;
  const reactions = message.didCommMessage.body.reactions;
  const messageId = message._id;
  const attachmentsWithMetadata = useMemo(
    () =>
      message.didCommMessage.attachments.map((attachment: any) => {
        return {
          id: attachment.id,
          data: attachment.data,
          attachmentMetadata: JSON.parse(attachment.description),
        };
      }),
    [message.didCommMessage.attachments],
  );

  const [currentPosition, setCurrentPosition] = useState(0);

  const { audioPaused, setAudioPaused, playingAudioId, setPlayingAudioId } =
    useAudioRecordingPlayback();

  const attachmentsPresent = attachments.length > 0;

  const attachmentIsAudioRecording =
    attachmentsWithMetadata?.[0]?.attachmentMetadata?.subType ===
    'audioRecording';

  const audioId = attachmentIsAudioRecording ? attachments[0].id : null;
  const totalDuration =
    attachmentsWithMetadata?.[0]?.attachmentMetadata.recordingDuration;

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onUpdate(event => {
      translateX.value = event.translationX;
    })
    .onEnd(() => {
      if (translateX.value > SWIPE_THRESHOLD) {
        runOnJS(setRepliedToMessage)({
          textMessage: textMessage?.slice(0, 30) || '',
          repliedToMessageId: messageId,
          chatMember: chatMemberName,
        });
      } else if (translateX.value < -SWIPE_THRESHOLD) {
        runOnJS(setMessageIdToOpenReactionBox)(messageId);
      }
      translateX.value = 0;
    });

  const rStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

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

  const renderPagination = useCallback(
    (total: number, currentIndex: number) => {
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
    },
    [textMessage],
  );

  const onSnapToItem = useCallback((idx: number) => {
    setActiveSlide(idx);
  }, []);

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

  const downloadAndOpenFile = useCallback(
    async (attachment: AttachmentWithMetadata) => {
      try {
        const { attachmentMetadata, data } = attachment;
        const base64Data = data.base64.split(',')[1];
        const fileType = attachmentMetadata.type || 'application/octet-stream';
        const fileName = attachmentMetadata.fileName || `file_${Date.now()}`;
        const fileExtension = fileName.includes('.')
          ? ''
          : `.${fileType.split('/')[1] || 'bin'}`;
        const fullFileName = `${fileName}${fileExtension}`;
        const fileUri = `${FileSystem.cacheDirectory}${fullFileName}`;

        console.log('Writing file to cache directory...');
        await FileSystem.writeAsStringAsync(fileUri, base64Data, {
          encoding: FileSystem.EncodingType.Base64,
        });
        console.log('File written successfully');

        if (Platform.OS === 'android' && fileType === 'video/mp4') {
          console.log('Attempting to open MP4 file with VLC...');
          const vlcUrl = `vlc://${fileUri}`;
          const canOpenVLC = await Linking.canOpenURL(vlcUrl);
          if (canOpenVLC) {
            await Linking.openURL(vlcUrl);
          } else {
            console.log('VLC not installed or not set as default');
            await FileViewer.open(fileUri, { showOpenWithDialog: true });
          }
        } else {
          console.log('Attempting to open file...');
          await FileViewer.open(fileUri, { showOpenWithDialog: true });
        }
        console.log('File opened successfully');
      } catch (error) {
        console.error('Error in downloadAndOpenFile:', error);
        if (error instanceof Error) {
          console.error('Error message:', error.message);
          console.error('Error stack:', error.stack);
        }
        Alert.alert(
          'Error',
          'Failed to open the file. Please make sure you have a video player app installed and set as default.',
        );
      }
    },
    [],
  );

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

  const onSeekComplete = useCallback(
    async (value: number) => {
      setCurrentPosition(value);
      if (playingAudioId === audioId) {
        await audioRecorderPlayer.seekToPlayer(value);
      }
    },
    [audioId, playingAudioId, audioRecorderPlayer],
  );

  const openImageModal = useCallback(() => {
    const imageAttachments = attachmentsWithMetadata.filter(
      (att: any) => checkFileType(att.attachmentMetadata.type) === 'image',
    );
    const images = imageAttachments.map((att: any) => ({
      uri: att.data.base64,
    }));
    handleOpenImageViewModal(images);
  }, [attachmentsWithMetadata, handleOpenImageViewModal]);

  const renderAttachmentFileIcon = useCallback(
    (attachmentType?: string, lengthIsOne?: boolean) => {
      if (attachmentType === 'document') {
        return (
          <DocumentAttachment
            width={lengthIsOne ? normalizeSize(57) : normalizeSize(37.6)}
            height={lengthIsOne ? normalizeSize(70) : normalizeSize(47)}
          />
        );
      } else if (attachmentType === 'video') {
        return (
          <VideoAttachment
            width={lengthIsOne ? normalizeSize(57) : normalizeSize(37.6)}
            height={lengthIsOne ? normalizeSize(70) : normalizeSize(47)}
          />
        );
      } else if (attachmentType === 'audio') {
        return (
          <AudioAttachment
            width={lengthIsOne ? normalizeSize(57) : normalizeSize(37.6)}
            height={lengthIsOne ? normalizeSize(70) : normalizeSize(47)}
          />
        );
      } else if (attachmentType === 'archive') {
        return (
          <ArchiveAttachment
            width={lengthIsOne ? normalizeSize(57) : normalizeSize(37.6)}
            height={lengthIsOne ? normalizeSize(70) : normalizeSize(47)}
          />
        );
      }
    },
    [],
  );

  const renderAttachment = useCallback(
    (
      attachment: AttachmentWithMetadata,
      size?: { width: number; height: number },
      lengthIsOne?: boolean,
    ) => {
      const { attachmentMetadata, data } = attachment;
      const attachmentDimensions = size || { width: 250, height: 250 };

      let fileType;

      if (attachmentMetadata.type) {
        fileType = checkFileType(attachmentMetadata.type);
      }

      if (fileType === 'unknown') {
        return null;
      }

      if (fileType === 'image') {
        return (
          <Pressable onPress={openImageModal}>
            <Image
              source={{ uri: data.base64 }}
              style={styles(attachmentDimensions).imageAttachment}
            />
          </Pressable>
        );
      } else {
        return (
          <Pressable onPress={() => downloadAndOpenFile(attachment)}>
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
          </Pressable>
        );
      }
    },
    [renderAttachmentFileIcon, openImageModal, downloadAndOpenFile],
  );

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

  const renderAttachments = useCallback(() => {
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
            {renderAttachment(
              attachment,
              { width: 120, height: 120 },
              false,
              index,
            )}
          </View>
        ))}
      </View>
    );

    if (!attachmentsPresent || attachmentIsAudioRecording) {
      return null;
    } else if (attachments.length === 1 && !attachmentIsAudioRecording) {
      return renderAttachment(attachmentsWithMetadata[0], undefined, true, 0);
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
  }, [
    attachmentsWithMetadata,
    attachmentsPresent,
    attachmentIsAudioRecording,
    attachments,
    onSnapToItem,
    renderAttachment,
  ]);

  const renderTextOrAudioRecording = useCallback(() => {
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
  }, [
    attachmentsPresent,
    attachmentIsAudioRecording,
    textMessage,
    renderAudioButton,
    currentPosition,
    totalDuration,
    onSeekComplete,
    audioRecorderPlayer,
    isMyBalloon,
  ]);

  const handleSelectMessage = useCallback(() => {
    selectMessages({ ...message, canBeEdited: isMyBalloon });
  }, [message, selectMessages, isMyBalloon]);

  const renderMessageStatus = useCallback(() => {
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
  }, [messageStatus]);

  const isSelected = useMemo(
    () =>
      selectedMessages.some(
        (selectedMessage: any) => selectedMessage._id === message._id,
      ),
    [selectedMessages, message._id],
  );

  const isAttachmentBalloonButNotAudioMessage =
    attachmentsPresent && !attachmentIsAudioRecording;
  const isTextBalloon = !attachmentsPresent && textMessage;

  const handleLayout = useCallback(
    (event: any) => {
      const { height } = event.nativeEvent.layout;
      if (onLayout) {
        onLayout(height);
      }
    },
    [onLayout],
  );

  const initialReaction = useMemo(
    () =>
      reactions.find((reaction: any) => reaction.myDid === chatMember?.myDid)
        ?.emoji,
    [chatMember?.myDid, reactions],
  );

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={rStyle} onLayout={handleLayout}>
        {repliedToMessage && (
          <ReplyBalloon
            chatMemberName={chatMemberName}
            isMyBalloon={isMyBalloon}
            message={repliedToMessage}
            scrollToMessage={scrollToMessage}
          />
        )}
        <View
          style={[
            styles().container,
            isSelected && styles().selectedContainer,
            shouldHighlight && styles().highlightedContainer,
          ]}>
          {isMyBalloon && (
            <View style={styles().dateContainer}>
              {renderMessageStatus()}
              <CustomText
                variant={'h8'}
                text={formatDate(createdTime)}
                weight={'regular'}
                color={colors.shadowBlue}
              />
            </View>
          )}
          <View style={styles().balloonContainer}>
            {isMyBalloon && (
              <BouncyCheckbox
                isChecked={isSelected}
                useBuiltInState={false}
                onPress={handleSelectMessage}
                unFillColor={'transparent'}
                size={normalizeSize(18)}
                fillColor={colors.primaryBlue}
                innerIconStyle={{
                  borderColor: colors.primaryBlue,
                }}
                style={styles().myBalloonsCheckbox}
              />
            )}
            <View
              style={[
                styles().balloon,
                isAttachmentBalloonButNotAudioMessage &&
                  styles().balloonWithAttachments,
                isTextBalloon && styles().balloonTextContainer,
                isMyBalloon ? null : styles().theirBalloon,
              ]}>
              {renderAttachments()}
              {attachments.length > 4 &&
                renderPagination(
                  Math.ceil(attachments.length / 4),
                  activeSlide,
                )}
              {renderTextOrAudioRecording()}
              {reactions.length > 0 && (
                <ReactionBox reactions={reactions} variant={'h8'} />
              )}
            </View>
            {!isMyBalloon && (
              <BouncyCheckbox
                isChecked={isSelected}
                useBuiltInState={false}
                onPress={handleSelectMessage}
                unFillColor={'transparent'}
                size={normalizeSize(18)}
                fillColor={colors.tertiaryBlue}
                innerIconStyle={{
                  borderColor: colors.tertiaryBlue,
                }}
                style={styles().theirBalloonsCheckbox}
              />
            )}
          </View>
          {!isMyBalloon && (
            <View style={styles().dateContainer}>
              <CustomText
                variant={'h8'}
                text={formatDate(createdTime)}
                weight={'regular'}
                color={colors.shadowBlue}
              />
            </View>
          )}
        </View>
        {shouldOpenReactionBox && (
          <ReactionSelector
            messageId={messageIdToOpenReactionBox}
            initialReaction={initialReaction}
            setMessageIdToOpenReactionBox={setMessageIdToOpenReactionBox}
            myDid={chatMember?.myDid}
            theirDid={chatMember?.theirDid}
          />
        )}
      </Animated.View>
    </GestureDetector>
  );
};

const styles = (imageSize?: { width: number; height: number }) =>
  StyleSheet.create({
    container: {
      width: '100%',
      backgroundColor: colors.white,
      flexDirection: 'row',
      marginTop: normalizeSize(10),
      paddingHorizontal: normalizeSize(20),
      paddingVertical: normalizeSize(5),
      justifyContent: 'space-between',
    },
    selectedContainer: {
      backgroundColor: colors.primaryBlueOpacity35,
    },
    highlightedContainer: {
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
    checkbox: {
      borderRadius: normalizeSize(10),
      borderWidth: 1,
      borderColor: colors.primaryBlue,
      width: normalizeSize(30),
      height: normalizeSize(30),
    },
    myBalloonsCheckbox: {
      marginRight: normalizeSize(-10),
    },
    theirBalloonsCheckbox: {
      marginLeft: normalizeSize(6),
    },
    balloonTextContainer: {
      paddingVertical: normalizeSize(10),
    },
    balloonContainer: {
      flexDirection: 'row',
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
