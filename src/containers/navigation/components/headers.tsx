import Header from '~components/Header';
import { LogoWithText } from '~assets/icons';
import CustomText from '~components/CustomText';
import { colors } from '~constants/colors';
import * as React from 'react';

const WelcomeHeader = () => <Header Icon={LogoWithText()} />;
const PinCodeHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Please set up your log in pin code'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const BiometricsHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Enable biometric log in'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const AboutYouHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Set up your account'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const TermsAndConditionsHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Just one more thing.'}
        variant={'h1'}
        color={colors.black}
        weight={'semiBold'}
      />
    }
  />
);

const HomeHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Home'}
        variant={'h1'}
        color={colors.black}
        weight={'regular'}
      />
    }
  />
);

const ChatsHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Chats'}
        variant={'h1'}
        color={colors.black}
        weight={'regular'}
      />
    }
  />
);

const GroupsHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Groups'}
        variant={'h1'}
        color={colors.black}
        weight={'regular'}
      />
    }
  />
);

const ProfileHeader = () => (
  <Header
    Title={
      <CustomText
        text={'Profile'}
        variant={'h1'}
        color={colors.black}
        weight={'regular'}
      />
    }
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
};
