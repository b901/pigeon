import React from 'react';
import Header from '~components/Header';
import { LogoWithText, Phone, ChevronLeft, Bell } from '~assets/icons';
import IconButton from '~components/IconButton';
import RoundButton from '~components/RoundButton';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';

const PinCodeTitle = () => (
  <CustomText
    text={'Please set up your log in pin code'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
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
const AboutYouTitle = () => (
  <CustomText
    text={'Set up your account'}
    variant={'h1'}
    color={colors.black}
    weight={'semiBold'}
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

const WelcomeHeader = () => <Header icon={LogoWithText} />;
const PinCodeHeader = () => <Header title={PinCodeTitle} />;
const BiometricsHeader = () => <Header title={BiometricsTitle} />;
const AboutYouHeader = () => <Header title={AboutYouTitle} />;
const TermsAndConditionsHeader = () => (
  <Header title={TermsAndConditionsTitle} />
);
const HomeHeader = () => (
  <Header title={HomeTitle} rightButton={NotificationsButton} />
);
const ChatsHeader = () => (
  <Header title={ChatsTitle} rightButton={NotificationsButton} />
);
const GroupsHeader = () => (
  <Header title={GroupsTitle} rightButton={NotificationsButton} />
);
const ProfileHeader = () => (
  <Header title={ProfileTitle} rightButton={NotificationsButton} />
);
const ChatHeader = () => (
  <Header
    leftButton={BackButton}
    rightButton={PhoneButton}
    title={ChatTitle}
    subtitle={ChatSubtitle}
    avatar={require('~assets/images/avatarPlaceholder.png')}
  />
);
const GroupChatHeader = () => <Header title={GroupChatTitle} />;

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
};
