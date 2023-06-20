import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import QRCodeScanner from 'react-native-qrcode-scanner';

const GenerateQRCodeView = () => {
  const handleScan = data => {
    console.log(data);
  };

  return (
    <View style={styles.container}>
      <QRCodeScanner
        onRead={handleScan}
        cameraProps={{ ratio: '1:1' }}
        cameraStyle={{
          width: 300,
          height: 300,
          alignSelf: 'center',
        }}
        showMarker={true}
        // markerStyle={{ borderColor: '#FFF', borderRadius: 0 }}
        // customMarker={
        //   <View style={styles.rectangleContainer}>
        //     <View style={styles.topOverlay} />
        //     <View style={{ flexDirection: 'row' }}>
        //       <View style={styles.leftAndRightOverlay} />
        //       <View style={styles.rectangle} />
        //       <View style={styles.leftAndRightOverlay} />
        //     </View>
        //     <View style={styles.bottomOverlay} />
        //   </View>
        // }
      />
    </View>
  );
};

const overlayColor = 'rgba(0,0,0,0.5)'; // this gives us a black color with a 50% transparency

const rectDimensions = 300; // this is equivalent to 255 from a 393 device width
const rectBorderWidth = 10; // this is equivalent to 2 from a 393 device width
const rectBorderColor = 'red';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  rectangleContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  rectangle: {
    height: rectDimensions,
    width: rectDimensions,
    borderWidth: rectBorderWidth,
    borderColor: rectBorderColor,
    backgroundColor: 'transparent',
  },
  topOverlay: {
    flex: 1,
    height: '20%',
    width: '100%',
    backgroundColor: overlayColor,
  },
  bottomOverlay: {
    flex: 1,
    height: '20%',
    width: '100%',
    backgroundColor: overlayColor,
  },
  leftAndRightOverlay: {
    height: rectDimensions,
    width: '20%',
    backgroundColor: overlayColor,
  },
});

export default GenerateQRCodeView;
