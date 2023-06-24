import * as React from 'react';
import Svg, {
  G,
  Path,
  Defs,
  LinearGradient,
  Stop,
  ClipPath,
} from 'react-native-svg';
import normalizeSize from '~utils/normalizeSize';

const LogoWithText = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(98)}
      height={normalizeSize(38)}
      viewBox="0 0 98 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_45_948)">
        <Path
          d="M40.67 8.705s-6.111 1.985-5.454 12.235c.658 10.25-9.075 14.582-9.075 14.582l-4.646-9.782 2.853-13.572S30.498.26 40.67 8.705z"
          fill="url(#paint0_linear_45_948)"
        />
        <Path
          d="M2.155 0S7.602 5.085 18.93 8.38c11.327 3.295 20.623 14.827 12.345 23.424-8.279 8.598-19.68 7.45-26.796 1.432 0 0 15.031-5.229 5.447-10.1C.34 18.267-2.42 10.89 2.155 0z"
          fill="url(#paint1_linear_45_948)"
        />
        <Path
          d="M48.33 18.593c.49-.26 1.052-.389 1.684-.389.735 0 1.4.178 1.995.536.595.358 1.063.863 1.41 1.524.348.657.522 1.42.522 2.288 0 .87-.174 1.634-.521 2.301-.348.67-.816 1.184-1.411 1.551-.596.367-1.26.55-1.995.55-.63 0-1.188-.128-1.669-.381a3.558 3.558 0 01-1.172-.964v5.247h-2.171V18.339h2.171v1.224c.28-.389.664-.71 1.157-.97zm3.07 2.631a2.182 2.182 0 00-.837-.85 2.284 2.284 0 00-1.126-.29c-.403 0-.763.1-1.107.299a2.238 2.238 0 00-.837.863c-.211.376-.32.823-.32 1.33 0 .508.106.955.32 1.332.214.376.49.667.837.865.347.2.717.297 1.107.297.391 0 .779-.1 1.126-.306.348-.202.627-.495.838-.872.21-.376.32-.826.32-1.346 0-.52-.106-.951-.32-1.325v.003zM55.668 16.975a1.182 1.182 0 01-.378-.897c0-.358.127-.655.378-.896a1.34 1.34 0 01.956-.361c.384 0 .7.119.952.36.254.242.378.54.378.897 0 .358-.127.655-.378.897-.254.238-.57.357-.952.357s-.701-.119-.956-.357zm2.026 1.367v8.475h-2.171v-8.475h2.17zM64.89 18.58c.484.252.868.576 1.147.97v-1.208h2.187v8.536c0 .787-.161 1.487-.48 2.105a3.555 3.555 0 01-1.443 1.469c-.642.361-1.417.545-2.326.545-1.222 0-2.22-.282-3.003-.842-.781-.563-1.222-1.325-1.324-2.295h2.156c.114.39.36.695.735.925.375.229.834.342 1.374.342.63 0 1.141-.186 1.535-.557.394-.37.59-.936.59-1.692v-1.315c-.28.398-.664.728-1.157.994-.494.266-1.052.398-1.681.398a3.729 3.729 0 01-1.986-.55 3.874 3.874 0 01-1.42-1.552c-.347-.667-.518-1.435-.518-2.3 0-.867.174-1.62.518-2.28.347-.664.816-1.172 1.411-1.53a3.792 3.792 0 011.995-.535c.642 0 1.203.125 1.69.373zm.837 2.663a2.178 2.178 0 00-.837-.857 2.269 2.269 0 00-1.132-.3c-.403 0-.776.098-1.117.29a2.211 2.211 0 00-.831.851c-.214.374-.32.814-.32 1.325s.106.958.32 1.337c.214.38.49.676.837.878.348.205.717.306 1.108.306.39 0 .781-.1 1.132-.297.35-.198.63-.483.837-.856.208-.373.31-.817.31-1.337s-.102-.967-.31-1.337l.003-.003zM78.274 23.222h-6.281c.052.612.27 1.092.651 1.438.382.349.853.52 1.411.52.807 0 1.38-.342 1.722-1.025h2.341a3.859 3.859 0 01-1.426 2.014c-.704.526-1.567.789-2.59.789-.828 0-1.57-.18-2.227-.545a3.827 3.827 0 01-1.535-1.539c-.367-.66-.55-1.425-.55-2.294 0-.87.18-1.646.543-2.31a3.768 3.768 0 011.52-1.53c.651-.358 1.402-.535 2.249-.535.847 0 1.548.174 2.196.52a3.69 3.69 0 011.504 1.474c.357.64.534 1.371.534 2.197 0 .306-.022.581-.062.826zm-2.187-1.438c-.01-.55-.211-.991-.605-1.325-.394-.33-.875-.495-1.442-.495-.537 0-.99.159-1.359.48-.366.321-.592.768-.676 1.337h4.079l.003.003zM81.5 26.413a3.92 3.92 0 01-1.558-1.539c-.378-.66-.567-1.425-.567-2.294 0-.87.192-1.631.58-2.295a4.044 4.044 0 011.59-1.539c.674-.364 1.421-.541 2.25-.541.828 0 1.575.18 2.248.541a4.003 4.003 0 011.591 1.539c.388.664.583 1.429.583 2.295 0 .866-.198 1.634-.595 2.294a4.1 4.1 0 01-1.613 1.54c-.676.36-1.433.544-2.274.544-.84 0-1.572-.18-2.233-.545H81.5zm3.343-1.606c.347-.186.623-.471.828-.85.208-.377.31-.836.31-1.377 0-.805-.214-1.426-.645-1.86a2.12 2.12 0 00-1.573-.65 2.09 2.09 0 00-1.56.65c-.419.434-.63 1.052-.63 1.86 0 .807.205 1.426.615 1.86.41.434.92.649 1.541.649a2.31 2.31 0 001.11-.282h.004zM97.054 19.174c.63.637.946 1.527.946 2.668v4.972h-2.171v-4.681c0-.673-.17-1.19-.512-1.551-.341-.361-.806-.545-1.396-.545-.59 0-1.073.18-1.417.545-.348.36-.521.878-.521 1.551v4.681H89.81V18.34h2.172v1.056c.288-.367.66-.655 1.11-.863.45-.208.943-.315 1.483-.315 1.023 0 1.851.318 2.481.957h-.003z"
          fill="#000"
        />
      </G>
      <Defs>
        <LinearGradient
          id="paint0_linear_45_948"
          x1={21.4977}
          y1={20.6002}
          x2={40.6691}
          y2={20.6002}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#003E94" />
          <Stop offset={1} stopColor="#2D63CB" />
        </LinearGradient>
        <LinearGradient
          id="paint1_linear_45_948"
          x1={1.81408}
          y1={30.6081}
          x2={23.532}
          y2={8.58837}
          gradientUnits="userSpaceOnUse">
          <Stop stopColor="#003E94" />
          <Stop offset={1} stopColor="#2D63CB" />
        </LinearGradient>
        <ClipPath id="clip0_45_948">
          <Path fill="#fff" d="M0 0H98V38H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

const KeyboardDelete = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(24)}
      height={normalizeSize(18)}
      viewBox="0 0 24 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M21 1H8L1 9l7 8h13a2 2 0 002-2V3a2 2 0 00-2-2zM18 6l-6 6M12 6l6 6"
        stroke="#B4B4B4"
        strokeWidth={normalizeSize(2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const KeyboardClear = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(24)}
      height={normalizeSize(20)}
      viewBox="0 0 24 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1 1.998v6h6M23 17.998v-6h-6"
        stroke="#B4B4B4"
        strokeWidth={normalizeSize(2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M20.49 6.998a9 9 0 00-14.85-3.36L1 7.998m22 4l-4.64 4.36a9 9 0 01-14.85-3.36"
        stroke="#B4B4B4"
        strokeWidth={normalizeSize(2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ArrowUp = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(10)}
      height={normalizeSize(6)}
      viewBox="0 0 10 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9 1L5 5 1 1"
        stroke="#B4B4B4"
        strokeWidth={normalizeSize(2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ArrowDown = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(10)}
      height={normalizeSize(6)}
      viewBox="0 0 10 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9 1L5 5 1 1"
        stroke="#B4B4B4"
        strokeWidth={normalizeSize(2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const HomeBlurred = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(20)}
      height={normalizeSize(20)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M8 1H1v7h7V1zM19 1h-7v7h7V1zM19 12h-7v7h7v-7zM8 12H1v7h7v-7z"
        stroke="#546B82"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const HomeFocused = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(18)}
      height={normalizeSize(18)}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M7 0H0v7h7V0zM18 0h-7v7h7V0zM18 11h-7v7h7v-7zM7 11H0v7h7v-7z"
        fill="#2E63C9"
      />
    </Svg>
  );
};

const ChatBlurred = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(20)}
      height={normalizeSize(20)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M19 13a2 2 0 01-2 2H5l-4 4V3a2 2 0 012-2h14a2 2 0 012 2v10z"
        stroke="#546B82"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ChatFocused = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(18)}
      height={normalizeSize(18)}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M18 12a2 2 0 01-2 2H4l-4 4V2a2 2 0 012-2h14a2 2 0 012 2v10z"
        fill="#2E63C9"
      />
    </Svg>
  );
};

const GroupsBlurred = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(24)}
      height={normalizeSize(20)}
      viewBox="0 0 24 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M17 19v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 9a4 4 0 100-8 4 4 0 000 8zM23 19v-2a4 4 0 00-3-3.87M16 1.13a4 4 0 010 7.75"
        stroke="#546B82"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const GroupsFocused = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(24)}
      height={normalizeSize(20)}
      viewBox="0 0 24 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path d="M17 19v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" fill="#2F63C6" />
      <Path
        d="M17 19v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
        stroke="#3062C2"
        strokeWidth={normalizeSize(1.2)}
        strokeLinejoin="round"
      />
      <Path
        d="M9 9a4 4 0 100-8 4 4 0 000 8z"
        fill="#2F63C6"
        stroke="#3062C2"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M23 18.5V17a4 4 0 00-3-3.87M16 1.13a4 4 0 010 7.75"
        stroke="#2F63C6"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ProfileBlurred = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(18)}
      height={normalizeSize(20)}
      viewBox="0 0 18 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M17 19v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 9a4 4 0 100-8 4 4 0 000 8z"
        stroke="#546B82"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ProfileFocused = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(18)}
      height={normalizeSize(19)}
      viewBox="0 0 18 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path d="M17 19v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" fill="#2E63CA" />
      <Path
        d="M17 19v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"
        stroke="#2F62C4"
        strokeWidth={normalizeSize(1.2)}
        strokeLinejoin="round"
      />
      <Path
        d="M9 9a4 4 0 100-8 4 4 0 000 8z"
        fill="#2E63CA"
        stroke="#2F62C4"
        strokeWidth={normalizeSize(1.2)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ChatPlus = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(34)}
      height={normalizeSize(34)}
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M33 16.111a14.898 14.898 0 01-1.6 6.756 15.111 15.111 0 01-13.511 8.355 14.898 14.898 0 01-6.756-1.6L1 33l3.378-10.133a14.898 14.898 0 01-1.6-6.756A15.111 15.111 0 0111.133 2.6 14.898 14.898 0 0117.89 1h.889A15.075 15.075 0 0133 15.222v.89zM18 10v12M12 16h12"
        stroke="#FFF5F5"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const WhiteClose = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1.5 1.5l17 17M1.5 18.5l17-17"
        stroke="#FFF5F5"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const PaperClip = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(22)}
      height={normalizeSize(23)}
      viewBox="0 0 22 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M20.438 10.662l-9.19 9.19a6.003 6.003 0 11-8.49-8.49l9.19-9.19a4.002 4.002 0 015.66 5.66l-9.2 9.19a2.001 2.001 0 11-2.83-2.83l8.49-8.48"
        stroke="#546B82"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const PaperPlane = (props?: any) => {
  return (
    <Svg
      width={22}
      height={22}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M21 1L10 12M21 1l-7 20-4-9-9-4 20-7z"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const MutedBell = (props?: any) => {
  return (
    <Svg
      width={17}
      height={17}
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9.68 14.636a1.364 1.364 0 01-2.36 0M4.586 4.586a3.996 3.996 0 00-.177 1.187c0 4.773-2.045 6.136-2.045 6.136h9.545M12.59 5.773a4.09 4.09 0 00-6.36-3.41M1 1l15 15"
        stroke="#4E5C76"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Bell = (props?: any) => {
  return (
    <Svg
      width={21}
      height={22}
      viewBox="0 0 21 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16.454 6.835a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9zM12.184 19.835a2 2 0 01-3.46 0"
        stroke="#4E5C76"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ChevronLeft = (props?: any) => {
  return (
    <Svg
      width={8}
      height={14}
      viewBox="0 0 8 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M7 13L1 7l6-6"
        stroke="#283D59"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Phone = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M19.888 14.92v3a2 2 0 01-2.18 2 19.791 19.791 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 011.998 0h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11l-1.27 1.27a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.574 2.81.7a2 2 0 011.72 2.03z"
        fill="#283D59"
      />
    </Svg>
  );
};

const Lock = (props?: any) => {
  return (
    <Svg
      width={10}
      height={11}
      viewBox="0 0 10 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M8.2 5.05H1.9a.9.9 0 00-.9.9V9.1a.9.9 0 00.9.9h6.3a.9.9 0 00.9-.9V5.95a.9.9 0 00-.9-.9zM2.8 5.05v-1.8a2.25 2.25 0 014.5 0v1.8"
        stroke="#4E5C76"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Close = (props?: any) => {
  return (
    <Svg
      width={13}
      height={12}
      viewBox="0 0 13 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1.95 1.05l9.9 9.9M1.95 10.95l9.9-9.9"
        stroke="#283D59"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const BlueWarning = (props?: any) => {
  return (
    <Svg
      width={22}
      height={22}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M6.86 1h8.28L21 6.86v8.28L15.14 21H6.86L1 15.14V6.86L6.86 1zM11 7v4M11 15h.01"
        stroke="#2E63C8"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const RedWarning = (props?: any) => {
  return (
    <Svg
      width={22}
      height={22}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M6.86 1h8.28L21 6.86v8.28L15.14 21H6.86L1 15.14V6.86L6.86 1zM11 7v4M11 15h.01"
        stroke="#E22B1F"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Cloud = (props?: any) => {
  return (
    <Svg
      width={25}
      height={18}
      viewBox="0 0 25 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M18.006 7h-1.26a8 8 0 10-7.74 10h9a5 5 0 000-10z"
        stroke="#4E5C76"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const QRCode = (props?: any) => {
  return (
    <Svg
      width={19}
      height={19}
      viewBox="0 0 19 19"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1.9 2.85a.95.95 0 01.95-.95h1.9a.95.95 0 000-1.9h-1.9A2.85 2.85 0 000 2.85v1.9a.95.95 0 101.9 0v-1.9zM17.1 16.15a.95.95 0 01-.95.95h-1.9a.95.95 0 000 1.9h1.9A2.85 2.85 0 0019 16.15v-1.9a.95.95 0 10-1.9 0v1.9zM1.9 16.15c0 .525.425.95.95.95h1.9a.95.95 0 110 1.9h-1.9A2.85 2.85 0 010 16.15v-1.9a.95.95 0 111.9 0v1.9zM16.15 1.9a.95.95 0 01.95.95v1.9a.95.95 0 001.9 0v-1.9A2.85 2.85 0 0016.15 0h-1.9a.95.95 0 000 1.9h1.9zM3.8 7.6c0 .525.425.95.95.95H7.6a.95.95 0 00.95-.95V4.75a.95.95 0 00-.95-.95H4.75a.95.95 0 00-.95.95V7.6zM3.8 14.25c0 .525.425.95.95.95H7.6a.95.95 0 00.95-.95V11.4a.95.95 0 00-.95-.95H4.75a.95.95 0 00-.95.95v2.85zM10.45 7.6c0 .525.425.95.95.95h2.85a.95.95 0 00.95-.95V4.75a.95.95 0 00-.95-.95H11.4a.95.95 0 00-.95.95V7.6zM10.45 14.25c0 .525.425.95.95.95h2.85a.95.95 0 00.95-.95V11.4a.95.95 0 00-.95-.95H11.4a.95.95 0 00-.95.95v2.85z"
        fill="#4E5C76"
      />
    </Svg>
  );
};

const LogOut = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M7 19H3a2 2 0 01-2-2V3a2 2 0 012-2h4M14 15l5-5-5-5M19 10H7"
        stroke="#4E5C76"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

export {
  LogoWithText,
  KeyboardDelete,
  KeyboardClear,
  ArrowDown,
  ArrowUp,
  HomeBlurred,
  HomeFocused,
  ChatBlurred,
  ChatFocused,
  GroupsBlurred,
  GroupsFocused,
  ProfileBlurred,
  ProfileFocused,
  ChatPlus,
  WhiteClose,
  PaperClip,
  PaperPlane,
  MutedBell,
  Bell,
  ChevronLeft,
  Phone,
  Lock,
  Close,
  BlueWarning,
  Cloud,
  QRCode,
  LogOut,
  RedWarning,
};
