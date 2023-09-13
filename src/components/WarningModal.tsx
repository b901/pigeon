import React from 'react';
import { View, StyleSheet, Modal } from 'react-native';

import CustomText from '~components/CustomText';
import InteractionHelperButton from '~components/InteractionHelperButton';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import Spacer from '~components/Spacer';

interface IWarningModal {
  modalVisible: boolean;
  text: string;
  buttonText: string;
  closeModal: () => void;
  icon?: React.FC;
}

const WarningModal: React.FC<IWarningModal> = ({
  modalVisible,
  closeModal,
  text,
  buttonText,
  icon: Icon,
}) => {
  return (
    <View style={styles.centeredView}>
      <Modal
        animationType="fade"
        visible={modalVisible}
        transparent={true}
        onRequestClose={closeModal}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {Icon && <Icon />}
            {Icon && <Spacer distance={'h5.5'} vertical />}
            <CustomText
              color={colors.red}
              variant={'h6'}
              weight={'medium'}
              text={text}
              textAlign={'center'}
            />
            <Spacer distance={'h3'} vertical />
            <InteractionHelperButton label={buttonText} onPress={closeModal} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  modalView: {
    margin: normalizeSize(30),
    padding: normalizeSize(30),
    borderRadius: normalizeSize(10),
    backgroundColor: colors.bluishWhiteLight,
    alignItems: 'center',
  },
});

export default WarningModal;
