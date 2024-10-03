import React, { useEffect, useState } from 'react';
import Header from '~components/Header';
import { NativeStackHeaderProps } from '@react-navigation/native-stack';
import { LogoWithText, Phone, ChevronLeft, Search } from '~assets/icons';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import SCREENS from '~constants/screens';
import { ASYNC_STORAGE_KEYS } from '~constants/keys.ts';
import { getData } from '~utils/asyncStorage.ts';

const PinCodeTitle = () => (
  <CustomText
    text={'Set up your pin code'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
  />
);

const PinCodeSubtitle = () => (
  <CustomText
    text={
      'This pin code will be used every time you want to unlock your Pigeon app.'
    }
    variant={'h6'}
    weight={'light'}
    color={colors.darkGray}
  />
);

const BiometricsTitle = () => (
  <CustomText
    text={'Enable biometric log in'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
  />
);

const BiometricsSubtitle = () => (
  <CustomText
    text={
      'Allow the app to use your devices biometrics to log you into the app.'
    }
    variant={'h6'}
    weight={'light'}
    color={colors.darkGray}
  />
);

const AboutYouTitle = () => (
  <CustomText
    text={'Pick your display name'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
  />
);

const AboutYouSubtitle = () => (
  <CustomText
    text={'This can be your real name, a nickname or anything else you like.'}
    variant={'h6'}
    weight={'light'}
    color={colors.darkGray}
  />
);

const TermsAndConditionsTitle = () => (
  <CustomText
    text={'Just one more thing.'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
  />
);

const TermsAndConditionsSubtitle = () => (
  <CustomText
    text={'Before you continue, please read our Terms and Conditions.'}
    variant={'h6'}
    weight={'light'}
    color={colors.darkGray}
  />
);

const HomeTitle = () => {
  const [profile, setProfile] = useState({
    displayName: '',
    avatar: '',
  });

  useEffect(() => {
    getData(ASYNC_STORAGE_KEYS.PROFILE).then(p => {
      setProfile(p);
    });
  }, []);

  return (
    <CustomText
      text={'Hello, ' + profile?.displayName}
      variant={'h1'}
      color={colors.black}
      weight={'regular'}
    />
  );
};

const ChatsTitle = () => (
  <CustomText
    text={'Chats'}
    variant={'h1'}
    color={colors.black}
    weight={'regular'}
  />
);

const NewChatTitle = () => (
  <CustomText
    text={'New Chat'}
    variant={'h1'}
    color={colors.black}
    weight={'regular'}
  />
);

const GroupsTitle = () => (
  <CustomText
    text={'Groups'}
    variant={'h1'}
    color={colors.black}
    weight={'regular'}
  />
);

const BackupsTitle = () => (
  <CustomText
    text={'Backups'}
    variant={'h2.5'}
    color={colors.black}
    weight={'regular'}
  />
);

const CreateBackupTitle = () => (
  <CustomText
    text={'Create a backup'}
    variant={'h2.5'}
    color={colors.black}
    weight={'regular'}
  />
);

const RestoreBackupTitle = () => (
  <CustomText
    text={'Restore Your Profile'}
    variant={'h2.5'}
    color={colors.black}
    weight={'regular'}
  />
);

const OnboardingBackupTitle = () => (
  <CustomText
    text={'Create a backup'}
    variant={'h2.5'}
    color={colors.black}
    weight={'regular'}
  />
);

const CustomChatTitle = (title: string) => {
  return (
    <CustomText
      text={title}
      variant={'h4'}
      color={colors.black}
      weight={'medium'}
    />
  );
};

const ShareTitle = () => {
  return (
    <CustomText
      text={'Share to'}
      variant={'h4'}
      color={colors.black}
      weight={'medium'}
    />
  );
};

const BackButton = ({ onPress }: { onPress: () => void }) => (
  <IconButton icon={ChevronLeft} onPress={onPress} />
);

const PhoneButton = () => <IconButton icon={Phone} />;

const SearchButton = ({ onPress }: { onPress: () => void }) => (
  <RoundButton
    icon={Search}
    onPress={onPress}
    backgroundColor={'transparent'}
    border
  />
);

const WelcomeHeader = () => <Header icon={LogoWithText} />;

const PinCodeHeader = () => (
  <Header title={PinCodeTitle} subtitle={PinCodeSubtitle} />
);

const BiometricsHeader = () => (
  <Header title={BiometricsTitle} subtitle={BiometricsSubtitle} />
);

const AboutYouHeader = () => (
  <Header title={AboutYouTitle} subtitle={AboutYouSubtitle} />
);

const TermsAndConditionsHeader = () => (
  <Header
    title={TermsAndConditionsTitle}
    subtitle={TermsAndConditionsSubtitle}
  />
);

const HomeHeader = () => {
  return (
    <Header
      title={HomeTitle}
      rightButton={SearchButton}
      screenToNavigate={SCREENS.SEARCH}
    />
  );
};

const ShareHeader = React.memo(
  ({
    handleSearch,
    searchValue,
    additionalLeftButtonHandler,
    inputSearchLeftButtonHandler,
  }: any) => {
    return (
      <Header
        title={ShareTitle}
        rightButton={SearchButton}
        hasSearch
        handleSearch={handleSearch}
        searchValue={searchValue}
        additionalLeftButtonHandler={additionalLeftButtonHandler}
        inputSearchLeftButtonHandler={inputSearchLeftButtonHandler}
      />
    );
  },
);

const SearchHeader = React.memo(() => {
  return <Header rightButton={SearchButton} hasSearch />;
});

const ChatsHeader = () => {
  return (
    <Header
      title={ChatsTitle}
      rightButton={SearchButton}
      screenToNavigate={SCREENS.SEARCH}
    />
  );
};

const NewChatHeader = () => {
  return (
    <Header
      title={NewChatTitle}
      rightButton={SearchButton}
      screenToNavigate={SCREENS.SEARCH}
    />
  );
};

const GroupsHeader = () => {
  return (
    <Header
      title={GroupsTitle}
      rightButton={SearchButton}
      screenToNavigate={SCREENS.SEARCH}
    />
  );
};

const BackupsHeader = () => (
  <Header title={BackupsTitle} leftButton={BackButton} titleCenter />
);

const CreateBackupHeader = () => (
  <Header title={CreateBackupTitle} leftButton={BackButton} titleCenter />
);

const OnboardingBackupHeader = () => (
  <Header title={OnboardingBackupTitle} leftButton={BackButton} titleCenter />
);

const RestoreBackupHeader = () => (
  <Header title={RestoreBackupTitle} leftButton={BackButton} titleCenter />
);

const ChatHeader = React.memo(({ avatar, title }: any) => {
  return (
    <Header
      leftButton={BackButton}
      rightButton={PhoneButton}
      title={() => CustomChatTitle(title)}
      subtitle={ChatSubtitle}
      avatar={avatar}
      displayName={title}
      customGoBackHandler={customGoBackHandler}
    />
  );
});

const GroupChatHeader: React.FC<NativeStackHeaderProps> = React.memo(
  ({ route }: NativeStackHeaderProps) => {
    const { avatar, title } = route.params as { avatar: any; title: string };

    return (
      <Header
        leftButton={BackButton}
        rightButton={PhoneButton}
        title={() => CustomChatTitle(title)}
        subtitle={ChatSubtitle}
        avatar={avatar}
        displayName={title}
      />
    );
  },
);

export {
  WelcomeHeader,
  PinCodeHeader,
  BiometricsHeader,
  AboutYouHeader,
  TermsAndConditionsHeader,
  HomeHeader,
  ChatsHeader,
  GroupsHeader,
  ChatHeader,
  GroupChatHeader,
  BackupsHeader,
  CreateBackupHeader,
  OnboardingBackupHeader,
  NewChatHeader,
  ShareHeader,
  SearchHeader,
  RestoreBackupHeader,
};
