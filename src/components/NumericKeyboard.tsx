import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { KeyboardClear, KeyboardDelete } from '~assets/icons';
import CustomText from '~components/CustomText';

const NumericKeyboard: React.FC<any> = ({ onKeyPress }) => {
  const buttons = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['reload', '0', 'delete'],
  ];

  const numColumns = 3;
  const numRows = buttons.length;
  const screenWidth = Dimensions.get('window').width;
  const screenHeight = Dimensions.get('window').height;

  const totalHorizontalPadding = normalizeSize(10 * 2);
  const totalVerticalPadding = normalizeSize(10 * numRows);
  const totalMargin = normalizeSize(5 * 2 * Math.max(numRows, numColumns - 1));

  const containerWidth = screenWidth - totalHorizontalPadding;
  const containerHeight = screenHeight - totalVerticalPadding;

  const buttonSize =
    Math.min(containerWidth / numColumns, containerHeight / numRows) -
    totalMargin;

  return (
    <View style={styles.container}>
      {buttons.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map(button => (
            <TouchableOpacity
              key={button}
              style={[styles.button, { width: buttonSize, height: buttonSize }]}
              onPress={() => onKeyPress(button)}>
              {button === 'delete' ? (
                <KeyboardDelete />
              ) : button === 'reload' ? (
                <KeyboardClear />
              ) : (
                <CustomText
                  text={button}
                  variant={'h2'}
                  weight={'medium'}
                  color={colors.charcoalBlack}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.paleGray,
    padding: normalizeSize(10),
    borderTopLeftRadius: normalizeSize(20),
    borderTopRightRadius: normalizeSize(20),
    borderBottomLeftRadius: normalizeSize(20),
    borderBottomRightRadius: normalizeSize(20),
    marginBottom: normalizeSize(10),
    marginLeft: normalizeSize(10),
    marginRight: normalizeSize(10),
  },
  row: {
    flexDirection: 'row',
    marginBottom: normalizeSize(5),
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: colors.paleGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: normalizeSize(20),
  },
  buttonText: {
    fontSize: 20,
    color: colors.charcoalBlack,
  },
});

export default NumericKeyboard;
