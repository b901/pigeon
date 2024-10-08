import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View, LayoutChangeEvent } from 'react-native';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Avatar from '~components/Avatar';
import Spacer from '~components/Spacer';
import { formatDate } from '~utils/strings';

interface ISearchCardProps {
  data: {
    id: string;
    displayName: string;
    avatar: any;
    message?: string;
    createdTime?: number;
  };
  onPress: () => void;
  searchedSubstring: string;
}

const SearchCard: React.FC<ISearchCardProps> = ({
  data,
  onPress,
  searchedSubstring,
}) => {
  const [availableWidth, setAvailableWidth] = useState(0);

  const formattedDate = useMemo(() => {
    return data.createdTime
      ? formatDate(new Date(data.createdTime).toISOString())
      : '';
  }, [data.createdTime]);

  const onContentLayout = useCallback((event: LayoutChangeEvent) => {
    const { width } = event.nativeEvent.layout;
    setAvailableWidth(width);
  }, []);

  const truncateAroundSubstring = useCallback(
    (text: string, searchTerm: string, maxWidth: number) => {
      if (!text) {
        return '';
      }

      const measureText = (txt: string) => {
        return txt.length * 8;
      };

      const lowercaseText = text.toLowerCase();
      const lowercaseSearchTerm = searchTerm.toLowerCase();
      const index = lowercaseText.indexOf(lowercaseSearchTerm);

      if (index === -1 || measureText(text) <= maxWidth) {
        return text;
      }

      let start = index;
      let end = index + searchTerm.length;
      let leftPart = '';
      let rightPart = '';

      while (start > 0 || end < text.length) {
        if (start > 0) {
          leftPart = text[start - 1] + leftPart;
          start--;
        }
        if (end < text.length) {
          rightPart += text[end];
          end++;
        }
        if (measureText(leftPart + searchTerm + rightPart) > maxWidth) {
          break;
        }
      }

      return (
        (start > 0 ? '...' : '') +
        leftPart +
        text.slice(index, index + searchTerm.length) +
        rightPart +
        (end < text.length ? '...' : '')
      );
    },
    [],
  );

  const renderHighlightedText = useCallback(
    (text: string, isMessage: boolean = false) => {
      if (!text) {
        return null;
      }

      const maxTextWidth = availableWidth - (isMessage ? normalizeSize(70) : 0);
      const truncatedText = truncateAroundSubstring(
        text,
        searchedSubstring,
        maxTextWidth,
      );

      const parts = [];
      let lastIndex = 0;
      const lowercaseText = truncatedText.toLowerCase();
      const lowercaseSearchTerm = searchedSubstring.toLowerCase();

      let searchIndex = lowercaseText.indexOf(lowercaseSearchTerm);
      while (searchIndex !== -1) {
        if (searchIndex > lastIndex) {
          parts.push(truncatedText.slice(lastIndex, searchIndex));
        }
        parts.push(
          truncatedText.slice(
            searchIndex,
            searchIndex + searchedSubstring.length,
          ),
        );
        lastIndex = searchIndex + searchedSubstring.length;
        searchIndex = lowercaseText.indexOf(lowercaseSearchTerm, lastIndex);
      }
      if (lastIndex < truncatedText.length) {
        parts.push(truncatedText.slice(lastIndex));
      }

      return (
        <View style={styles.textContainer}>
          {parts.map((part, index) => (
            <CustomText
              key={index}
              variant={isMessage ? 'h6' : 'h4'}
              color={
                part.toLowerCase() === lowercaseSearchTerm
                  ? colors.primaryBlue
                  : isMessage
                  ? colors.darkGray
                  : colors.black
              }
              weight={isMessage ? 'regular' : 'medium'}
              text={part}
            />
          ))}
        </View>
      );
    },
    [searchedSubstring, availableWidth, truncateAroundSubstring],
  );

  return (
    <Pressable onPress={onPress} style={styles.container}>
      <Avatar
        avatar={data.avatar}
        displayName={data.displayName}
        variant="h4"
      />
      <Spacer distance="h5" />
      <View style={styles.contentWrapper} onLayout={onContentLayout}>
        <View style={styles.textWrapper}>
          {renderHighlightedText(data.displayName)}
          {data.message && (
            <View style={styles.messageWrapper}>
              {renderHighlightedText(data.message, true)}
            </View>
          )}
        </View>
        {formattedDate && (
          <View style={styles.dateWrapper}>
            <CustomText
              variant="h7"
              color={colors.darkGray}
              weight="regular"
              text={formattedDate}
            />
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    alignItems: 'center',
    marginBottom: normalizeSize(15),
  },
  contentWrapper: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textWrapper: {
    flex: 1,
    marginRight: normalizeSize(10),
  },
  textContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  messageWrapper: {
    flexDirection: 'row',
    overflow: 'hidden',
  },
  dateWrapper: {
    alignItems: 'flex-end',
  },
});

export default SearchCard;
