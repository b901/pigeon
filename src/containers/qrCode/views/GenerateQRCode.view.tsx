import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import QRCodeScanner from 'react-native-qrcode-scanner';

const GenerateQRCodeView = () => {
  const handleScan = (data: any) => {
    console.log('data: ', data);
  };

  return (
    <QRCodeScanner
      cameraContainerStyle={{ height: 200, backgroundColor: 'red' }}
      onRead={handleScan}
      // flashMode={RNCamera.Constants.FlashMode.torch}
      topContent={
        <View style={{ height: 200, backgroundColor: 'red' }}>
          <Text>OK. Got it!</Text>
        </View>
      }
      bottomContent={
        <View>
          <Text>OK. Got it!</Text>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({});

export default GenerateQRCodeView;
