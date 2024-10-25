import React from 'react';
import ProfileView from '~containers/profile/views/Profile.view';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SCREENS from '~constants/screens';

const ProfileStack = createNativeStackNavigator<any>();

const ProfileStackNavigator = () => {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name={SCREENS.PROFILE}
        component={ProfileView}
        options={{
          headerShown: false,
        }}
      />
    </ProfileStack.Navigator>
  );
};

export default ProfileStackNavigator;
