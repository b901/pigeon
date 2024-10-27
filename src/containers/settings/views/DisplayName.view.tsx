import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import CustomText from '~components/CustomText';
import Spacer from '~components/Spacer';
import { colors } from '~constants/colors';
import normalizeSize from '~utils/normalizeSize';
import { getData, setData } from '~utils/asyncStorage';
import { ASYNC_STORAGE_KEYS } from '~constants/keys';
import useChangeAndroidNavBarColor from '~hooks/useChangeAndroidNavBarColor';
import { Close } from '~assets/icons';

const DisplayName = () => {
  useChangeAndroidNavBarColor();
  const [displayName, setDisplayName] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [_, setOriginalName] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const profileData = await getData(ASYNC_STORAGE_KEYS.PROFILE);
      setDisplayName(profileData?.displayName || '');
      setOriginalName(profileData?.displayName || '');
    };
    fetchProfile();
  }, []);

  const handleSave = async () => {
    const profileData = await getData(ASYNC_STORAGE_KEYS.PROFILE);
    const updatedProfile = { ...profileData, displayName };
    await setData(ASYNC_STORAGE_KEYS.PROFILE, updatedProfile);
    setIsEditing(false);
    setOriginalName(displayName);
  };

  const handleClose = () => {
    setDisplayName('');
    setIsEditing(true);
  };

  const handleInputChange = (text: string) => {
    setDisplayName(text);
    setIsEditing(true);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Spacer distance={'h5'} vertical />
      <View style={styles.boxContainer}>
        <View style={styles.displayNameContainer}>
          <TextInput
            style={styles.input}
            value={displayName}
            onChangeText={handleInputChange}
            onFocus={() => setIsEditing(true)}
          />
          <TouchableOpacity onPress={isEditing ? handleSave : handleClose}>
            {isEditing ? (
              <CustomText
                text="Save"
                variant={'h5.5'}
                color={colors.darkBlueGray}
                weight={'medium'}
              />
            ) : (
              <Close width={13} height={12} stroke={colors.darkGray} />
            )}
          </TouchableOpacity>
        </View>
      </View>
      <Spacer distance={'h2'} vertical />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.offWhite,
    paddingHorizontal: normalizeSize(20),
  },
  boxContainer: {
    width: '100%',
    backgroundColor: colors.white,
    borderRadius: 15,
    paddingHorizontal: normalizeSize(16),
  },
  displayNameContainer: {
    paddingVertical: normalizeSize(20),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    fontSize: normalizeSize(16),
    color: colors.darkGray,
    fontWeight: '500',
    flex: 1,
    marginRight: normalizeSize(10),
  },
});

export default DisplayName;
