import React from 'react';
import SCREENS from '~constants/screens';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LogInView from '~containers/auth/logIn/views/LogIn.view';

const LogInStack = createNativeStackNavigator<any>();

const LogInStackNavigator = () => {
  return (
    <LogInStack.Navigator>
      <LogInStack.Screen
        name={SCREENS.LOG_IN}
        component={LogInView}
        options={{
          headerShown: false,
        }}
      />
    </LogInStack.Navigator>
  );
};

export default LogInStackNavigator;
