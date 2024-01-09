// @ts-ignore
import { TextDecoder, TextEncoder } from 'text-encoding';
import 'react-native-get-random-values';

global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import initPushNotificationHandlers from './pushNotificationsInitializer';

initPushNotificationHandlers();

AppRegistry.registerComponent(appName, () => App);
