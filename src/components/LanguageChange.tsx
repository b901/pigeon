import React from 'react';
import { View } from 'react-native';
import { Picker } from '@react-native-picker/picker';


import { useTranslation } from '../providers/LanguageSwitchProvider';

const LanguageChange: React.FC = () => {
  const { t, changeLanguage , language} = useTranslation();
 const languageOptions = [
   { label: 'English', value: 'en' },
   { label: 'Spanish', value: 'es' },
   { label: 'Serbian', value: 'sr' },
 ];
  return (
    <View>
      <Picker
        selectedValue={language ?? ''} // Use empty string as default if language is null
        onValueChange={(value, index) => changeLanguage(value)}>
        {languageOptions.map((option, index) => (
          <Picker.Item key={index} label={option.label} value={option.value} />
        ))}
      </Picker>
    </View>
  );
};

export default LanguageChange;
