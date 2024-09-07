import React, { useCallback } from 'react';
import { View, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import Modal from 'react-native-modal';
import CustomText from './CustomText';
import { colors } from '~constants/colors';
import Spacer from './Spacer';
import normalizeSize from '~utils/normalizeSize';

type PopUpModalProps = {
  isVisible: boolean;
  onClose: () => void;
  title: string;
  icon?: React.FC;
  primaryAction?: () => void;
  secondaryAction?: () => void;
  primaryActionText?: string;
  secondaryActionText?: string;
  primaryLoading?: boolean;
  secondaryLoading?: boolean;
};

const PopUpModal = ({
  isVisible,
  onClose,
  title,
  icon: Icon,
  primaryAction,
  secondaryAction,
  primaryActionText,
  secondaryActionText,
  primaryLoading,
  secondaryLoading,
}: PopUpModalProps) => {
  const renderPrimaryLoadingOrText = useCallback(() => {
    if (primaryLoading) {
      return <ActivityIndicator color={colors.shadowBlue} size={'small'} />;
    }

    return (
      <CustomText
        variant={'h7'}
        text={primaryActionText || ''}
        weight={'medium'}
        color={colors.shadowBlue}
      />
    );
  }, [primaryActionText, primaryLoading]);

  const renderSecondaryLoadingOrText = useCallback(() => {
    if (secondaryLoading) {
      return <ActivityIndicator color={colors.shadowBlue} size={'small'} />;
    }

    return (
      <CustomText
        variant={'h7'}
        text={secondaryActionText || ''}
        weight={'medium'}
        color={colors.shadowBlue}
      />
    );
  }, [secondaryActionText, secondaryLoading]);

  const renderButtons = useCallback(() => {
    const singleButton = !secondaryAction || !primaryAction;

    return (
      <View style={styles.buttonContainer}>
        {secondaryAction && (
          <Pressable
            disabled={secondaryLoading || primaryLoading}
            onPress={secondaryAction}
            style={[styles.button, singleButton && styles.singleButton]}>
            {renderSecondaryLoadingOrText()}
          </Pressable>
        )}
        {primaryAction && (
          <Pressable
            disabled={secondaryLoading || primaryLoading}
            onPress={primaryAction}
            style={[styles.button, singleButton && styles.singleButton]}>
            {renderPrimaryLoadingOrText()}
          </Pressable>
        )}
      </View>
    );
  }, [
    renderSecondaryLoadingOrText,
    renderPrimaryLoadingOrText,
    primaryAction,
    secondaryAction,
    secondaryLoading,
    primaryLoading,
  ]);

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={onClose}
      onBackButtonPress={onClose}
      backdropColor={colors.white}
      useNativeDriver
      hideModalContentWhileAnimating
      backdropOpacity={0.5}
      animationIn="fadeIn"
      animationOut="fadeOut"
      style={styles.modal}>
      <View style={styles.modalContent}>
        {Icon && <Icon />}
        <Spacer distance={'h5'} vertical />
        <CustomText
          variant={'h5'}
          text={title || ''}
          weight={'medium'}
          color={colors.shadowBlue}
          textAlign={'center'}
        />
        <Spacer distance={'h5'} vertical />
        {renderButtons()}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: colors.bluishWhiteLight,
    borderColor: colors.bluishWhiteDark,
    borderWidth: 1,
    borderRadius: normalizeSize(20),
    paddingHorizontal: normalizeSize(20),
    paddingVertical: normalizeSize(30),
    alignItems: 'center',
    width: '90%',
    shadowColor: colors.midGray,
    shadowOffset: {
      width: 0,
      height: normalizeSize(2),
    },
    shadowOpacity: 0.25,
    shadowRadius: normalizeSize(4),
    elevation: normalizeSize(5),
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    borderRadius: normalizeSize(160 / 2),
    width: normalizeSize(160),
    height: normalizeSize(52),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.bluishWhiteDark,
    justifyContent: 'center',
    alignItems: 'center',
  },
  singleButton: {
    width: '100%',
  },
});

export default PopUpModal;
