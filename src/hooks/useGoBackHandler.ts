import { useNavigation } from '@react-navigation/native';
import { DependencyList, useEffect } from 'react';
import { BackHandler } from 'react-native';

const useGoBackHandler = (
  onGoBackCallback: () => boolean | null | undefined,
  deps?: DependencyList,
) => {
  const navigation = useNavigation<any>();

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', onGoBackCallback);
    navigation.addListener('gestureEnd', onGoBackCallback);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', onGoBackCallback);
      navigation.removeListener('gestureEnd', onGoBackCallback);
    };
  }, [navigation, onGoBackCallback, deps]);
};

export default useGoBackHandler;
