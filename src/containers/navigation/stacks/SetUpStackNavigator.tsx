import React from 'react';
import Welcome from '~containers/welcome/views/Welcome.view';
import PinCodeSetUpView from '~containers/pinCode/views/PinCodeSetUp.view';
import BiometricsView from '~containers/biometrics/views/Biometrics.view';
import AboutYouView from '~containers/aboutYou/views/AboutYou.view';
import TermsAndConditionsView from '~containers/termsAndConditions/views/TermsAndConditions.view';
import RestoreBackup from '~containers/settings/views/RestoreBackup.view';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SCREENS from '~constants/screens';
import {
  WelcomeHeader,
  PinCodeHeader,
  BiometricsHeader,
  AboutYouHeader,
  TermsAndConditionsHeader,
  RestoreBackupHeader,
} from '../components/headers';
import { SetUpStackParamList } from '../../../types/navigation/index';

const SetUpStack = createNativeStackNavigator<SetUpStackParamList>();

const SetUpStackNavigator = ({
  onBackupRestored,
}: {
  onBackupRestored: () => void;
}) => {
  // TODO: Prevent back button on Android as well.
  return (
    <SetUpStack.Navigator screenOptions={{ gestureEnabled: false }}>
      <SetUpStack.Screen
        name={SCREENS.WELCOME}
        component={Welcome}
        options={{
          header: WelcomeHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.PIN_CODE_SET_UP}
        component={PinCodeSetUpView}
        options={{
          header: PinCodeHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.BIOMETRICS}
        component={BiometricsView}
        options={{
          header: BiometricsHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.ABOUT_YOU}
        component={AboutYouView}
        options={{
          header: AboutYouHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.TERMS_AND_CONDITIONS}
        component={TermsAndConditionsView}
        options={{
          header: TermsAndConditionsHeader,
        }}
      />
      <SetUpStack.Screen
        name={SCREENS.RESTORE_BACKUP}
        options={{
          header: RestoreBackupHeader,
        }}>
        {({ navigation, route }) => (
          <RestoreBackup
            navigation={navigation}
            route={route}
            onBackupRestored={onBackupRestored}
          />
        )}
      </SetUpStack.Screen>
    </SetUpStack.Navigator>
  );
};

export default SetUpStackNavigator;
