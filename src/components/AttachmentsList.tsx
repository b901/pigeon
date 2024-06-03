import React, { useCallback } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { colors } from '~constants/colors.ts';
import normalizeSize from '~utils/normalizeSize';
import AttachmentPreview from '~components/AttachmentPreview.tsx';

type Attachment = {
  id: string;
  description: string;
  data: {
    base64: string;
  };
};

type AttachmentSelectorProps = {
  attachments: [Attachment] | [];
  handleRemoveAttachment: (id: string) => void;
  attachmentAddingLoading: boolean;
  messageSendingLoading: boolean;
};

const AttachmentsList = ({
  attachments,
  handleRemoveAttachment,
  attachmentAddingLoading,
  messageSendingLoading,
}: AttachmentSelectorProps) => {
  const renderItem = ({ item }: { item: Attachment }) => {
    return (
      <AttachmentPreview
        attachment={item}
        handleRemoveAttachment={handleRemoveAttachment}
        messageSendingLoading={messageSendingLoading}
      />
    );
  };

  const ListHeaderComponent = useCallback(() => {
    if (attachmentAddingLoading) {
      return <ActivityIndicator size="small" color={colors.white} />;
    }
  }, [attachmentAddingLoading]);

  return (
    <View style={styles.container}>
      {/*TODO: Refactor this to FlashList once you figure out why vertical alignment of items when the list is horizontal is not working.*/}
      <FlatList
        style={styles.listContainer}
        horizontal
        keyExtractor={item => item.id}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
        data={attachments}
        renderItem={renderItem}
        ListFooterComponent={ListHeaderComponent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: normalizeSize(86),
    backgroundColor: colors.darkestBlue,
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  listContainer: {
    flex: 1,
  },
  contentContainer: {
    alignItems: 'center',
    paddingHorizontal: normalizeSize(30),
  },
});

export default AttachmentsList;
