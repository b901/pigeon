import React from 'react';
import Header from '~components/Header';
import { LogoWithText, Phone, ChevronLeft, Bell, Close } from '~assets/icons';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';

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
      'This pin code will be used every time you want to log in into your Pigeon account.'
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
    text={'Set up your account'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
  />
);
const AboutYouSubtitle = () => (
  <CustomText
    text={'Enter your basic information, so others can recognize you.'}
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
const HomeTitle = () => (
  <CustomText
    text={'Home'}
    variant={'h1'}
    color={colors.black}
    weight={'regular'}
  />
);
const ChatsTitle = () => (
  <CustomText
    text={'Chats'}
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
const ProfileTitle = () => (
  <CustomText
    text={'Profile'}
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
const ChatTitle = () => (
  <CustomText
    text={'Jacob Jones'}
    variant={'h4'}
    color={colors.black}
    weight={'medium'}
  />
);
const ChatSubtitle = () => (
  <CustomText
    text={'online'}
    variant={'h6'}
    color={colors.green}
    weight={'regular'}
  />
);
const GroupChatTitle = () => (
  <CustomText
    text={'Profile'}
    variant={'h1'}
    color={colors.black}
    weight={'regular'}
  />
);

const BackButton = ({ onPress }: { onPress: () => void }) => (
  <IconButton icon={ChevronLeft} onPress={onPress} />
);
const PhoneButton = () => <IconButton icon={Phone} />;
const NotificationsButton = () => (
  <RoundButton icon={Bell} backgroundColor={'transparent'} border dot />
);
const RoundCloseButton = ({ onPress }: { onPress: () => void }) => (
  <RoundButton
    icon={Close}
    onPress={onPress}
    backgroundColor={'transparent'}
    border
  />
);
const RoundBackButton = ({ onPress }: { onPress: () => void }) => (
  <RoundButton
    icon={ChevronLeft}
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
const HomeHeader = () => (
  <Header title={HomeTitle} rightButton={NotificationsButton} gradient />
);
const ChatsHeader = () => (
  <Header title={ChatsTitle} rightButton={NotificationsButton} gradient />
);
const GroupsHeader = () => (
  <Header title={GroupsTitle} rightButton={NotificationsButton} gradient />
);
const ProfileHeader = () => <Header rightButton={NotificationsButton} />;
const BackupsHeader = () => (
  <Header title={ProfileTitle} leftButton={BackButton} />
);
const CreateBackupHeader = () => (
  <Header title={ProfileTitle} leftButton={BackButton} />
);
const ChatHeader = () => (
  <Header
    leftButton={BackButton}
    rightButton={PhoneButton}
    title={ChatTitle}
    subtitle={ChatSubtitle}
    avatar={require('~assets/images/avatarPlaceholder.png')}
    gradient
  />
);
const GroupChatHeader = () => <Header title={GroupChatTitle} gradient />;
const ScanQRCodeHeader = () => <Header />;
const GenerateQRCodeHeader = ({
  lastTabRouteName,
}: {
  lastTabRouteName: string;
}) => (
  <Header
    leftButton={RoundBackButton}
    rightButton={RoundCloseButton}
    lastTabRouteName={lastTabRouteName}
  />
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
  ProfileHeader,
  ChatHeader,
  GroupChatHeader,
  ScanQRCodeHeader,
  GenerateQRCodeHeader,
  BackupsTitle,
  CreateBackupTitle,
};
