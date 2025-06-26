// @ts-ignore
import { TextDecoder, TextEncoder } from 'text-encoding';
import { btoa, atob } from 'react-native-quick-base64';
import { Buffer } from 'buffer';
import 'react-native-get-random-values';

global.TextEncoder = global.TextEncoder || TextEncoder;
global.TextDecoder = global.TextDecoder || TextDecoder;

global.btoa = btoa;
global.atob = atob;
global.Buffer = Buffer;

// Suppress Firebase deprecation warnings
console.warn = (function(originalWarn) {
  return function(message, ...args) {
    if (
      typeof message === 'string' &&
      (message.includes('deprecated (as well as all React Native Firebase namespaced API)') ||
       message.includes('This method is deprecated') ||
       message.includes('Please use `getApp()` instead'))
    ) {
      return;
    }
    originalWarn.apply(console, [message, ...args]);
  };
})(console.warn);

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import initPushNotificationHandlers from './pushNotificationsInitializer';

initPushNotificationHandlers();

AppRegistry.registerComponent(appName, () => App);
