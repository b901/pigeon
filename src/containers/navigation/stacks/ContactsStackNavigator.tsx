import React from 'react';
import ContactsTopTabNavigator from '../tabs/ContactsTopTabNavigator';
import SCREENS from '~constants/screens';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const ContactsStack = createNativeStackNavigator();

const ContactsStackNavigator = () => {
  return (
    <ContactsStack.Navigator>
      <ContactsStack.Screen
        name={SCREENS.CONTACTS_STACK_NAVIGATOR}
        component={ContactsTopTabNavigator}
      />
    </ContactsStack.Navigator>
  );
};

export default ContactsStackNavigator;
