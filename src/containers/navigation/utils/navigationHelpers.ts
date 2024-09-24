import { createNavigationContainerRef } from '@react-navigation/native';

export const navigationRef = createNavigationContainerRef<any>();

const MAX_RETRIES = 10;
const RETRY_INTERVAL = 100;

export const navigate = (name: string, params: any = {}) => {
  let retries = 0;

  const attemptNavigation = () => {
    if (navigationRef.isReady()) {
      navigationRef.navigate(name, params);
    } else if (retries < MAX_RETRIES) {
      retries++;
      setTimeout(attemptNavigation, RETRY_INTERVAL);
    } else {
      console.warn(`Navigation failed after ${MAX_RETRIES} retries: ${name}`);
    }
  };

  attemptNavigation();
};
