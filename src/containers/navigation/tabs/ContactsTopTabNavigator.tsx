import React from 'react';
import CustomTopTabBar from '~containers/navigation/components/CustomTopTabBar';
import ContactsView from '~containers/qrCode/views/Contacts.view';
import ScanQrCodeView from '~containers/qrCode/views/ScanQrCode.view';
import GenerateQRCodeView from '~containers/qrCode/views/GenerateQRCode.view';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SCREENS from '~constants/screens';

const ContactsTopTab = createMaterialTopTabNavigator<any>();

const TopTabBar = (props: any) => <CustomTopTabBar {...props} />;

const ContactsTopTabNavigator = () => {
  return (
    <ContactsTopTab.Navigator tabBar={TopTabBar}>
      <ContactsTopTab.Screen name={SCREENS.CONTACTS} component={ContactsView} />
      <ContactsTopTab.Screen
        name={SCREENS.GENERATE_QR_CODE}
        component={GenerateQRCodeView}
        options={{ title: 'Share code' }}
      />
      <ContactsTopTab.Screen
        name={SCREENS.SCAN_QR_CODE}
        component={ScanQrCodeView}
        options={{ title: 'Scan code' }}
      />
    </ContactsTopTab.Navigator>
  );
};

export default ContactsTopTabNavigator;
