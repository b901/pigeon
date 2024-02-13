import React from 'react';
import { View, Text } from 'react-native';
import { Picker } from '@react-native-picker/picker';


import { useTranslation } from '../providers/LanguageSwitchProvider';

const LanguageChange: React.FC = () => {
  const { t, changeLanguage } = useTranslation();

  return (
    <View>
      {/* <RNPickerSelect
        fixAndroidTouchableBug={true}
        items={[
          { label: 'English', value: 'en' },
          { label: 'Spanish', value: 'es' },
          { label: 'Serbian', value: 'sr' },
        ]}
        onValueChange={value => changeLanguage(value)}
      /> */}

      <Picker
       
        onValueChange={value => changeLanguage(value)}>
        <Picker.Item label="English" value="en" />
        <Picker.Item label="Serbian" value="sr" />
      </Picker>
    </View>
  );
};

export default LanguageChange;
