import * as React from 'react';
import Svg, {
  G,
  Path,
  Defs,
  LinearGradient,
  Stop,
  ClipPath,
  Circle,
  Rect,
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

const Trash = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(24)}
      height={normalizeSize(24)}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9 3H15M3 6H21M19 6L18.2987 16.5193C18.1935 18.0975 18.1409 18.8867 17.8 19.485C17.4999 20.0118 17.0472 20.4353 16.5017 20.6997C15.882 21 15.0911 21 13.5093 21H10.4907C8.90891 21 8.11803 21 7.49834 20.6997C6.95276 20.4353 6.50009 20.0118 6.19998 19.485C5.85911 18.8867 5.8065 18.0975 5.70129 16.5193L5 6"
        stroke="#4E5C76"
        strokeWidth={normalizeSize(2)}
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
      width={normalizeSize(27)}
      height={normalizeSize(27)}
      viewBox="0 0 27 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M25.72 12.673c.004 1.813-.42 3.6-1.237 5.219a11.674 11.674 0 01-10.437 6.454c-1.812.005-3.6-.419-5.218-1.236L1 25.72l2.61-7.828a11.508 11.508 0 01-1.237-5.219A11.673 11.673 0 018.828 2.236 11.508 11.508 0 0114.046 1h.687a11.645 11.645 0 0110.986 10.986v.687zM14.132 7.952v9.27M9.497 12.587h9.27"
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
      width={17}
      height={17}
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

const BluePaperClip = (props?: any) => {
  return (
    <Svg
      width={22}
      height={23}
      viewBox="0 0 22 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M20.438 10.662l-9.19 9.19a6.003 6.003 0 11-8.49-8.49l9.19-9.19a4.002 4.002 0 015.66 5.66l-9.2 9.19a2.001 2.001 0 11-2.83-2.83l8.49-8.48"
        stroke="#2E63C9"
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
      width={17}
      height={18}
      viewBox="0 0 17 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16.173 1.577L8.029 9.72M16.173 1.577l-5.182 14.808L8.029 9.72 1.365 6.76l14.808-5.183z"
        stroke="#fff"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Microphone = (props?: any) => {
  return (
    <Svg
      width={13}
      height={17}
      viewBox="0 0 13 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M11.433 6.77v1.48a5.183 5.183 0 01-5.183 5.183M1.067 6.769V8.25a5.183 5.183 0 005.183 5.183m0 0v2.22m-2.962 0h5.923M6.25 10.472A2.221 2.221 0 014.029 8.25V3.067a2.221 2.221 0 014.442 0V8.25a2.221 2.221 0 01-2.221 2.221z"
        stroke="#fff"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const PlayAudioRecording = (props?: any) => {
  return (
    <Svg
      width={14}
      height={17}
      viewBox="0 0 14 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3.339.778l.03.02 8.79 5.86c.255.17.49.327.671.473.19.152.412.364.54.673.17.409.17.868 0 1.277-.128.309-.35.52-.54.673a9.73 9.73 0 01-.67.473l-8.821 5.88c-.311.207-.59.394-.828.522-.238.129-.563.276-.944.253a1.666 1.666 0 01-1.23-.658c-.23-.304-.288-.656-.312-.925C0 15.03 0 14.694 0 14.32V2.6v-.036c0-.373 0-.71.025-.978C.049 1.317.108.964.337.66c.294-.39.744-.63 1.23-.659.38-.022.706.125.944.253.237.129.517.315.828.523z"
        fill="#ADB8D2"
      />
    </Svg>
  );
};

const PauseAudioRecording = (props?: any) => {
  return (
    <Svg
      width={13}
      height={17}
      viewBox="0 0 13 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Rect width={5} height={17} rx={2.5} fill="#ADB8D2" />
      <Rect x={8} width={5} height={17} rx={2.5} fill="#ADB8D2" />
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
const LockProfile = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(22)}
      height={normalizeSize(22)}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1.8335 14.6667C1.8335 12.074 1.8335 10.7776 2.63895 9.97213C3.44441 9.16666 4.74077 9.16666 7.3335 9.16666H14.6668C17.2595 9.16666 18.5559 9.16666 19.3614 9.97213C20.1668 10.7776 20.1668 12.074 20.1668 14.6667C20.1668 17.2594 20.1668 18.5557 19.3614 19.3612C18.5559 20.1667 17.2595 20.1667 14.6668 20.1667H7.3335C4.74077 20.1667 3.44441 20.1667 2.63895 19.3612C1.8335 18.5557 1.8335 17.2594 1.8335 14.6667Z"
        stroke="#4E5C76"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10.9998 16.5C12.0124 16.5 12.8332 15.6792 12.8332 14.6667C12.8332 13.6542 12.0124 12.8333 10.9998 12.8333C9.98732 12.8333 9.1665 13.6542 9.1665 14.6667C9.1665 15.6792 9.98732 16.5 10.9998 16.5Z"
        stroke="#4E5C76"
        strokeWidth={2}
      />
      <Path
        d="M5.5 9.16668V7.33334C5.5 4.29578 7.96243 1.83334 11 1.83334C14.0376 1.83334 16.5 4.29578 16.5 7.33334V9.16668"
        stroke="#4E5C76"
        strokeWidth={2}
        strokeLinecap="round"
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

const Cancel = (props?: any) => {
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      {...props}>
      <Path
        d="M18 6L6 18M6 6l12 12"
        stroke="#283D59"
        strokeWidth={2}
        strokeLinecap="round"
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

const RoundFingerprint = (props?: any) => {
  return (
    <Svg
      width={80}
      height={80}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M49.222 60.784a54.288 54.288 0 008.736-13.02.838.838 0 111.513.723 55.958 55.958 0 01-9.005 13.421 84.833 84.833 0 01-3.235 3.385.84.84 0 11-1.18-1.19 83.35 83.35 0 003.171-3.319zM56.637 56.634a.838.838 0 111.389.94 56.708 56.708 0 01-4.056 5.288.839.839 0 01-1.268-1.098 54.997 54.997 0 003.935-5.13zM48.861 16.51a21.032 21.032 0 00-8.578-1.833 20.8 20.8 0 00-12.425 4.119c-1.33.983-2.541 2.12-3.607 3.385a.837.837 0 01-1.39-.152.838.838 0 01.108-.928 22.818 22.818 0 013.893-3.654 22.525 22.525 0 0119.358-3.655c1.138.31 2.25.707 3.327 1.188a.838.838 0 01-.685 1.53zM58.003 22.928a.838.838 0 01-1.176-.149 20.861 20.861 0 00-5.255-4.805.839.839 0 01.905-1.413 22.538 22.538 0 015.675 5.19.838.838 0 01-.149 1.177z"
        fill="#2E63C8"
      />
      <Path
        d="M58.014 30.495a.838.838 0 01-1.065-.522A17.599 17.599 0 0040.283 18.03c-7.645 0-14.562 5.104-16.822 12.41a.677.677 0 01-.02.06 12.723 12.723 0 01-.795 1.615.838.838 0 11-1.454-.835c.256-.44.482-.896.677-1.366 2.485-7.986 10.053-13.561 18.414-13.561A19.276 19.276 0 0158.536 29.43a.838.838 0 01-.522 1.064zM46.734 58.535c7.588-8.396 10.113-16.7 10.542-18.28.641-2.342.786-4.793.426-7.194a.839.839 0 111.658-.248 19.11 19.11 0 01-.466 7.881c-.446 1.645-3.072 10.286-10.916 18.966-.396.438-.803.879-1.21 1.31a.839.839 0 01-1.22-1.153c.4-.421.798-.853 1.186-1.282zM39.97 65.192a84.009 84.009 0 003.137-2.897.838.838 0 111.169 1.202c-1.034 1.005-2.11 2-3.2 2.956a.837.837 0 01-1.347-.36.836.836 0 01.24-.9z"
        fill="#2E63C8"
      />
      <Path
        d="M21.228 36.725c.21-.225.42-.452.623-.677 2.146-2.374 3.059-4.686 3.19-5.035a15.746 15.746 0 012.178-4.47.84.84 0 111.373.962 14.07 14.07 0 00-1.97 4.064c-.174.477-1.168 2.993-3.527 5.604-.21.232-.427.468-.645.7a.839.839 0 01-1.222-1.148zM44.02 21.883a14.193 14.193 0 00-13.329 3.24.838.838 0 11-1.128-1.24 15.87 15.87 0 0114.897-3.618c8.478 2.303 13.5 11.073 11.198 19.55a33.245 33.245 0 01-1.551 4.3.839.839 0 01-1.54-.665 31.52 31.52 0 001.473-4.074c2.06-7.585-2.435-15.432-10.02-17.493zM35.413 64.657a79.356 79.356 0 008.833-8.37 47.947 47.947 0 006.992-10.04.841.841 0 011.133-.364.84.84 0 01.355 1.136A49.623 49.623 0 0145.49 57.41a81.018 81.018 0 01-9.02 8.548.839.839 0 11-1.057-1.302z"
        fill="#2E63C8"
      />
      <Path
        d="M29.817 32.596c-.123.355-1.285 3.563-4.233 6.826a54.14 54.14 0 01-2.964 3.026.839.839 0 01-1.152-1.218 52.653 52.653 0 002.872-2.933c2.683-2.968 3.747-5.835 3.886-6.232a12.646 12.646 0 0112.057-9.003.839.839 0 010 1.676 10.962 10.962 0 00-10.466 7.858zM46.521 50.772a.838.838 0 11-1.369-.968c3.983-5.627 5.406-10.406 5.651-11.307a10.915 10.915 0 00-7.226-13.249.839.839 0 01.505-1.599 12.592 12.592 0 018.34 15.287c-.363 1.333-1.859 6.126-5.901 11.836zM31.716 63.307a76.298 76.298 0 0010.042-9.27c.486-.537.965-1.094 1.425-1.653a.839.839 0 111.296 1.065 48.09 48.09 0 01-1.477 1.713 77.987 77.987 0 01-10.267 9.476.84.84 0 01-1.186-.147.839.839 0 01.167-1.184zM21.378 45.81a56.958 56.958 0 005.45-5.264 24.86 24.86 0 001.696-2.097.84.84 0 011.36.982 26.561 26.561 0 01-1.812 2.24 58.614 58.614 0 01-5.611 5.419.838.838 0 01-1.084-1.28z"
        fill="#2E63C8"
      />
      <Path
        d="M42.263 28.357a7.544 7.544 0 00-9.239 5.223c-.067.207-.443 1.32-1.298 2.913a.836.836 0 01-1.136.343.841.841 0 01-.342-1.136 17.44 17.44 0 001.176-2.623 9.223 9.223 0 0117.76 4.98c-.34 1.256-2.363 7.876-8.67 14.856a74.771 74.771 0 01-4.269 4.35.838.838 0 11-1.148-1.223 72.932 72.932 0 004.172-4.25c6.053-6.698 7.974-12.981 8.298-14.173a7.555 7.555 0 00-5.304-9.26zM28.66 61.411a66.87 66.87 0 003.93-3.123.838.838 0 011.09 1.275 68.75 68.75 0 01-4.03 3.2.838.838 0 01-.99-1.352z"
        fill="#2E63C8"
      />
      <Path
        d="M21.705 49.863a60.033 60.033 0 007.61-7.068c3.936-4.355 5.243-8.496 5.321-8.752a5.869 5.869 0 0111.312 3.135c-.03.11-.097.346-.208.687a.839.839 0 01-1.594-.521c.1-.306.158-.511.184-.606a4.192 4.192 0 00-8.082-2.233l-.004.016c-.058.19-1.458 4.722-5.684 9.398a61.737 61.737 0 01-7.827 7.27.839.839 0 11-1.028-1.326zM26.144 59.096c2.097-1.494 6.269-4.721 10.638-9.555a37.715 37.715 0 006.15-9.177.84.84 0 111.52.71 39.414 39.414 0 01-6.426 9.59c-4.476 4.953-8.756 8.264-10.91 9.797a.839.839 0 01-.972-1.366z"
        fill="#2E63C8"
      />
      <Path
        d="M24.125 56.42c1.987-1.406 5.95-4.46 10.168-9.128 5.223-5.78 6.739-11.205 6.8-11.433a.839.839 0 10-1.618-.44c-.014.052-1.506 5.304-6.426 10.748a63.16 63.16 0 01-1.29 1.385.838.838 0 11-1.21-1.161c.426-.444.849-.898 1.256-1.348 4.611-5.103 6.041-10.025 6.054-10.07a2.517 2.517 0 013.967-1.325 2.517 2.517 0 01.886 2.65c-.066.245-1.686 6.045-7.175 12.118-4.326 4.788-8.4 7.927-10.444 9.373a.84.84 0 11-.968-1.37z"
        fill="#2E63C8"
      />
      <Path
        d="M22.598 53.393a49.1 49.1 0 001.495-1.135 62.785 62.785 0 004.064-3.503.838.838 0 111.147 1.223 64.445 64.445 0 01-4.173 3.597c-.53.418-1.05.812-1.546 1.174a.84.84 0 11-.987-1.356z"
        fill="#2E63C8"
      />
      <Circle cx={40} cy={40} r={39.5} stroke="#2E63C8" />
    </Svg>
  );
};

const LargeBlueCheckmark = (props?: any) => {
  return (
    <Svg
      width={64}
      height={64}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M62.17 8.75a2.411 2.411 0 00-3.41-.005l-28.937 28.86-10.44-11.338a2.413 2.413 0 00-3.55 3.267l12.141 13.185a2.41 2.41 0 003.478.075L62.165 12.16c.944-.94.946-2.469.005-3.412z"
        fill="#2E63C8"
      />
      <Path
        d="M61.588 29.588A2.412 2.412 0 0059.176 32c0 14.985-12.19 27.176-27.176 27.176-14.985 0-27.176-12.19-27.176-27.176C4.824 17.015 17.015 4.824 32 4.824A2.412 2.412 0 1032 0C14.355 0 0 14.355 0 32c0 17.644 14.355 32 32 32 17.644 0 32-14.356 32-32a2.412 2.412 0 00-2.412-2.412z"
        fill="#2E63C8"
      />
    </Svg>
  );
};

const PenWriting = (props?: any) => {
  return (
    <Svg
      width={18}
      height={17}
      viewBox="0 0 18 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9 16.219h8M13 1.552a1.886 1.886 0 112.667 2.667L4.556 15.33 1 16.22l.889-3.556L13 1.553z"
        stroke="#fff"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const AvatarPlaceholder = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(150)}
      height={normalizeSize(150)}
      viewBox="0 0 166 166"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        clipRule="evenodd"
        d="M112.93 108.099c-10.186 11.071-23.823 18.661-30.542 18.661-5.955 0-16.347-5.067-25.399-12.871-5.533-4.771-9.7-10.323-12.439-16.525-5.026-1.671-9.277-7.603-10.29-15.123-1.049-7.787 1.702-14.85 6.4-17.603v-3.653c0-23.324 19.024-42.348 42.349-42.348h0c23.325 0 42.348 19.024 42.348 42.349v3.662c4.687 2.761 7.431 9.816 6.383 17.593-1.088 8.078-5.912 14.323-11.421 15.423-1.914 3.685-4.376 7.161-7.389 10.435z"
        stroke="#ABB8C9"
        strokeWidth={2}
        strokeMiterlimit={22.9256}
        strokeLinejoin="round"
      />
      <Path
        d="M95.1 20.413c-5.053 24.21-28.233 39.422-51.84 35.65-.436-.069-1.808-.278-2.263-.377"
        stroke="#ABB8C9"
        strokeWidth={2}
        strokeMiterlimit={22.9256}
        strokeLinejoin="round"
      />
      <Path
        d="M40.324 147.363c10.552 0 19.158-8.606 19.158-19.158v-12.261M125.694 147.363c-10.552 0-19.158-8.606-19.158-19.158v-13.953"
        stroke="#ABB8C9"
        strokeWidth={2}
        strokeMiterlimit={22.9256}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M84.91 40.956c9.666 9.272 26.818 11.546 39.12 9.58"
        stroke="#ABB8C9"
        strokeWidth={2}
        strokeMiterlimit={22.9256}
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Search = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(20)}
      height={normalizeSize(20)}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9 17A8 8 0 109 1a8 8 0 000 16zM19 19l-4.35-4.35"
        stroke="#4E5C76"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const LeftArrow = (props?: any) => {
  return (
    <Svg
      width={normalizeSize(8)}
      height={normalizeSize(14)}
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

const WhiteCheckmark = (props?: any) => {
  return (
    <Svg
      width={24}
      height={18}
      viewBox="0 0 24 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M23.576.356a1.21 1.21 0 00-1.712-.002L7.341 14.838l-5.24-5.69a1.211 1.211 0 00-1.781 1.64l6.093 6.617c.224.242.536.383.865.39h.026c.32 0 .628-.127.855-.353L23.574 2.068a1.21 1.21 0 00.002-1.712z"
        fill="#fff"
      />
    </Svg>
  );
};

const ReplyToMessage = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M3.333 3.333V4.5c0 2.8 0 4.2.545 5.27a5 5 0 002.186 2.185c1.07.545 2.47.545 5.27.545h5.333m0 0L12.5 8.333m4.167 4.167L12.5 16.667"
        stroke="#2E63CA"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const CopyMessage = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_779_3973)">
        <Path
          d="M4.167 12.5c-.777 0-1.165 0-1.472-.127a1.666 1.666 0 01-.902-.902c-.126-.306-.126-.694-.126-1.47V4.332c0-.933 0-1.4.181-1.756.16-.314.415-.569.729-.729.356-.181.823-.181 1.756-.181H10c.776 0 1.165 0 1.471.127.408.169.733.493.902.902.127.306.127.694.127 1.47m-2.334 14.167h5.5c.934 0 1.4 0 1.757-.181.314-.16.569-.415.729-.729.181-.356.181-.823.181-1.756v-5.5c0-.934 0-1.4-.181-1.757a1.667 1.667 0 00-.729-.728C17.067 7.5 16.6 7.5 15.667 7.5h-5.5c-.934 0-1.4 0-1.757.182-.314.16-.569.414-.729.728-.181.357-.181.823-.181 1.757v5.5c0 .933 0 1.4.181 1.756.16.314.415.569.729.729.356.181.823.181 1.756.181z"
          stroke="#2E63CA"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_779_3973">
          <Path fill="#fff" d="M0 0H20V20H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

const ReactToMessage = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_779_3981)">
        <Path
          d="M6.667 11.667s1.25 1.666 3.333 1.666 3.333-1.666 3.333-1.666M12.5 7.5h.008M7.5 7.5h.008M18.333 10a8.333 8.333 0 11-16.666 0 8.333 8.333 0 0116.666 0zm-5.416-2.5a.417.417 0 11-.834 0 .417.417 0 01.833 0zm-5 0a.417.417 0 11-.834 0 .417.417 0 01.833 0z"
          stroke="#2E63CA"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_779_3981">
          <Path fill="#fff" d="M0 0H20V20H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

const Help = (props?: any) => {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M9.09 9C9.3251 8.33167 9.78915 7.76811 10.4 7.40913C11.0108 7.05016 11.7289 6.91894 12.4272 7.03871C13.1255 7.15849 13.7588 7.52152 14.2151 8.06353C14.6713 8.60553 14.9211 9.29152 14.92 10C14.92 12 11.92 13 11.92 13M12 17H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"
        stroke="#4E5C76"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const PinMessage = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M6.98 13.014l-4.713 4.714M9.745 5.535l-1.3 1.3c-.106.107-.16.16-.22.202a.834.834 0 01-.172.092 1.753 1.753 0 01-.29.071l-3.053.61c-.794.16-1.19.239-1.376.448a.833.833 0 00-.203.668c.039.277.325.563.897 1.135l5.905 5.905c.572.572.858.858 1.136.897a.833.833 0 00.667-.202c.21-.186.289-.583.447-1.376l.611-3.054c.03-.147.044-.22.071-.29a.836.836 0 01.092-.172 1.75 1.75 0 01.202-.22l1.3-1.3c.068-.068.102-.102.14-.132a.825.825 0 01.104-.07c.042-.024.086-.043.174-.08l2.079-.892c.606-.26.91-.39 1.047-.6a.834.834 0 00.12-.622c-.05-.246-.283-.48-.75-.946l-4.286-4.286c-.466-.466-.7-.7-.946-.75a.833.833 0 00-.622.12c-.21.138-.34.441-.6 1.048l-.89 2.078c-.039.088-.058.133-.081.174a.833.833 0 01-.071.105c-.03.037-.064.071-.132.139z"
        stroke="#2E63C9"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const DeleteItem = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M7.5 2.5h5M2.5 5h15m-1.667 0l-.584 8.766c-.088 1.315-.132 1.973-.416 2.472a2.5 2.5 0 01-1.082 1.012c-.516.25-1.175.25-2.493.25H8.742c-1.318 0-1.977 0-2.493-.25a2.5 2.5 0 01-1.082-1.012c-.284-.5-.328-1.157-.416-2.472L4.167 5m4.166 3.75v4.167m3.334-4.167v4.167"
        stroke="#D34646"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Gift = (props?: any) => {
  return (
    <Svg
      width={19}
      height={23}
      viewBox="0 0 19 23"
      fill="#4E5C76"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M0.156261 8.77594V19.7369C0.156259 20.0556 0.219148 20.3711 0.341324 20.6655C0.463499 20.9598 0.642559 21.2272 0.868242 21.4522C1.09392 21.6772 1.36179 21.8555 1.6565 21.9768C1.9512 22.0981 2.26695 22.16 2.58564 22.1591H16.4216C17.064 22.1591 17.6801 21.9039 18.1343 21.4496C18.5886 20.9954 18.8438 20.3793 18.8438 19.7369V8.77594C18.8438 8.13288 18.5888 7.51604 18.1348 7.06065C17.6807 6.60526 17.0646 6.34847 16.4216 6.34657H14.8834C15.0956 6.12779 15.2835 5.88682 15.4441 5.62782C15.7514 5.1131 15.9208 4.52782 15.9359 3.92851C15.9511 3.3292 15.8113 2.73612 15.5303 2.20657C15.2859 1.77968 14.9301 1.42717 14.501 1.18666C14.0719 0.94615 13.5855 0.82666 13.0938 0.840944C12.5553 0.823779 12.0194 0.923469 11.5231 1.13316C11.0268 1.34284 10.5818 1.65755 10.2188 2.05563C9.93157 2.35969 9.68952 2.70341 9.50001 3.07626C9.32158 2.70561 9.09171 2.36201 8.8172 2.05563C8.45413 1.65755 8.00914 1.34284 7.51284 1.13316C7.01654 0.923469 6.48071 0.823779 5.9422 0.840944C5.45026 0.826192 4.96348 0.944637 4.53332 1.18376C4.10316 1.42288 3.7456 1.77378 3.49845 2.19938C3.21742 2.72893 3.07772 3.32201 3.09283 3.92132C3.10794 4.52063 3.27735 5.10591 3.5847 5.62063C3.74525 5.87963 3.93321 6.1206 4.14532 6.33938H2.58564C2.266 6.33938 1.94951 6.40246 1.65429 6.52499C1.35908 6.64753 1.09094 6.82712 0.865262 7.05347C0.639579 7.27982 0.460783 7.54848 0.339119 7.84406C0.217455 8.13963 0.155315 8.45631 0.156261 8.77594ZM17.4063 8.77594V19.7369C17.4063 19.8662 17.3808 19.9942 17.3313 20.1137C17.2818 20.2332 17.2093 20.3417 17.1179 20.4332C17.0264 20.5246 16.9179 20.5971 16.7984 20.6466C16.6789 20.6961 16.5509 20.7216 16.4216 20.7216H10.2188L10.2691 7.78407H16.4431C16.7012 7.79155 16.9461 7.89935 17.126 8.08456C17.3058 8.26976 17.4064 8.51779 17.4063 8.77594ZM13.0938 2.30719C13.3336 2.29103 13.5732 2.34239 13.7854 2.45545C13.9975 2.56852 14.1737 2.73876 14.2941 2.94688C14.4521 3.25719 14.5266 3.6033 14.5102 3.95114C14.4938 4.29897 14.3871 4.63655 14.2006 4.93063C13.8916 5.46969 13.0794 6.36813 11.1244 6.36813H10.2188C10.2188 5.49844 10.3841 3.95313 11.2178 3.04032C11.454 2.78155 11.745 2.57884 12.0695 2.44702C12.3941 2.3152 12.7441 2.2576 13.0938 2.27844V2.30719ZM4.80657 4.90188C4.6201 4.6078 4.51342 4.27022 4.49704 3.92239C4.48065 3.57455 4.55513 3.22844 4.71314 2.91813C4.83291 2.71116 5.008 2.54166 5.21876 2.42867C5.42951 2.31567 5.66759 2.26365 5.90626 2.27844C6.24674 2.25754 6.5877 2.31101 6.90544 2.43512C7.22318 2.55924 7.5101 2.75104 7.74626 2.99719C8.5872 3.93157 8.73814 5.47688 8.78126 6.34657H7.88282C5.90626 6.34657 5.11564 5.44094 4.80657 4.90188ZM1.59376 8.77594C1.59376 8.51288 1.69826 8.2606 1.88427 8.07458C2.07029 7.88857 2.32257 7.78407 2.58564 7.78407H8.78126L8.73095 20.7216H2.58564C2.45572 20.7225 2.3269 20.6977 2.2066 20.6487C2.08631 20.5996 1.9769 20.5272 1.88471 20.4357C1.79251 20.3442 1.71933 20.2353 1.6694 20.1154C1.61946 19.9954 1.59376 19.8668 1.59376 19.7369V8.77594Z"
        stroke="#4E5C76"
        strokeWidth={0.3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const ReloadQRCode = (props?: any) => {
  return (
    <Svg
      width={33}
      height={27}
      viewBox="0 0 33 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M27.691 9.906a11.864 11.864 0 00-19.575-4.43L2 11.225m29 5.273l-6.116 5.747a11.864 11.864 0 01-19.575-4.429"
        stroke="#4E5C76"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const InviteFriend = (props?: any) => {
  return (
    <Svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M12 15.5H7.5C6.10444 15.5 5.40665 15.5 4.83886 15.6722C3.56045 16.06 2.56004 17.0605 2.17224 18.3389C2 18.9067 2 19.6044 2 21M19 21V15M16 18H22M14.5 7.5C14.5 9.98528 12.4853 12 10 12C7.51472 12 5.5 9.98528 5.5 7.5C5.5 5.01472 7.51472 3 10 3C12.4853 3 14.5 5.01472 14.5 7.5Z"
        stroke="#4E5C76"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Image = (props?: any) => {
  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M1 5.8c0-1.68 0-2.52.327-3.162a3 3 0 011.311-1.311C3.28 1 4.12 1 5.8 1h8.4c1.68 0 2.52 0 3.162.327a3 3 0 011.311 1.311C19 3.28 19 4.12 19 5.8v8.4c0 1.68 0 2.52-.327 3.162a3 3 0 01-1.311 1.311C16.72 19 15.88 19 14.2 19H5.8c-1.68 0-2.52 0-3.162-.327a3 3 0 01-1.311-1.311C1 16.72 1 15.88 1 14.2V5.8z"
        stroke="#546B82"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M7 7.5L4 13h12l-4.5-7.5L9 9 7 7.5z"
        stroke="#546B82"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const File = (props?: any) => {
  return (
    <Svg
      width={18}
      height={22}
      viewBox="0 0 18 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M11 1.27V5.4c0 .56 0 .84.109 1.054a1 1 0 00.437.437c.214.11.494.11 1.054.11h4.13M11 16H5m8-4H5m12-3.012V16.2c0 1.68 0 2.52-.327 3.162a3 3 0 01-1.311 1.311C14.72 21 13.88 21 12.2 21H5.8c-1.68 0-2.52 0-3.162-.327a3 3 0 01-1.311-1.311C1 18.72 1 17.88 1 16.2V5.8c0-1.68 0-2.52.327-3.162a3 3 0 011.311-1.311C3.28 1 4.12 1 5.8 1h3.212c.734 0 1.1 0 1.446.083.306.073.598.195.867.36.303.185.562.444 1.08.963l3.19 3.188c.518.519.777.778.963 1.081a3 3 0 01.36.867c.082.346.082.712.082 1.446z"
        stroke="#546B82"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const Camera = (props?: any) => {
  return (
    <Svg
      width={21}
      height={17}
      viewBox="0 0 21 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M20.703 3.894a2.48 2.48 0 00-2.56-2.08h-2.94a2.862 2.862 0 000-.31 1.93 1.93 0 00-2-1.5h-5.67a1.94 1.94 0 00-1.86 1.13 2.9 2.9 0 00-.18.57.52.52 0 010 .11h-2.88a3 3 0 00-.66.06 2.43 2.43 0 00-1.4.88 2.47 2.47 0 00-.55 1.56v9.53a2.34 2.34 0 00.35 1.35 2.55 2.55 0 002.28 1.2h15.57a2.37 2.37 0 002.11-1.09c.14-.224.248-.466.32-.72a3.29 3.29 0 00.1-.53c.18-3.77-.03-10.16-.03-10.16zm-18.09 11.08a1.07 1.07 0 01-1.07-.59 1.46 1.46 0 01-.11-.55v-9.48a1.05 1.05 0 011.12-1.16h3.53a.76.76 0 00.85-.85v-.09-.4a.46.46 0 01.15-.31.47.47 0 01.33-.14h5.67a.74.74 0 01.58.19.69.69 0 01.15.54 1.697 1.697 0 000 .23v.1a.749.749 0 00.79.73h3.49a1.09 1.09 0 011.146.653c.075.175.104.367.084.557V12.934a6.52 6.52 0 010 1 1.05 1.05 0 01-1.19 1H2.613v.04z"
        fill="#546B82"
      />
      <Path
        d="M13.863 12.604a5 5 0 00-3.5-8.41 5 5 0 00-4.95 5 4.85 4.85 0 001.44 3.49 4.91 4.91 0 003.51 1.47 4.93 4.93 0 003.5-1.55zm0-3.46a3.48 3.48 0 01-3.5 3.48 3 3 0 01-1.35-.26 3.669 3.669 0 01-1.14-.76 3.61 3.61 0 01-.76-1.14 3.68 3.68 0 01-.26-1.35c.001-.46.09-.914.26-1.34a3.67 3.67 0 01.76-1.14 3.5 3.5 0 011.14-.76 3.45 3.45 0 012.68 0c.427.179.814.44 1.14.77a3.57 3.57 0 011 2.5h.03zM16.443 6.084a.91.91 0 00.37.24c.135.06.282.09.43.09.151 0 .3-.03.44-.09a1 1 0 00.37-.25 1.15 1.15 0 00.25-.37c.051-.141.078-.29.08-.44 0-.152-.03-.301-.09-.44a1.18 1.18 0 00-.26-.37 1 1 0 00-.36-.26 1 1 0 00-.47-.06 1.1 1.1 0 00-.8.34 1.13 1.13 0 00-.2 1.24 1 1 0 00.24.37z"
        fill="#546B82"
      />
    </Svg>
  );
};

const Contacts = (props?: any) => {
  return (
    <Svg
      width={19}
      height={21}
      viewBox="0 0 19 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M18.002 7.447v-4.72a3.694 3.694 0 000-.58 2.56 2.56 0 00-2.6-2.14h-11.2a4.73 4.73 0 00-.52 0 2.59 2.59 0 00-2.09 2.59v.82h-.84a.76.76 0 00-.55.22.64.64 0 00-.18.47.67.67 0 00.75.66h.82v2.72h-.94a.58.58 0 00-.26.06.8.8 0 00-.19.16.62.62 0 00-.14.23.82.82 0 000 .26.68.68 0 00.68.65h.9v2.72h-.94a.79.79 0 00-.52.21.71.71 0 00-.122.752.661.661 0 00.652.388h.86v2.73h-.92a.68.68 0 00-.44.19.61.61 0 00-.21.43.69.69 0 00.13.46.7.7 0 00.42.25c.12.015.24.015.36 0h.68v.75c-.001.215.022.43.07.64a2.58 2.58 0 002.63 2h11c.198-.001.395-.018.59-.05a2.6 2.6 0 002.1-2.66c.02-3.38.02-6.79.02-10.21zm-15 9.55h.86a.68.68 0 00.69-.47.65.65 0 00-.326-.8.71.71 0 00-.314-.08h-.9v-2.73h.86a.67.67 0 00.685-.871.7.7 0 00-.135-.249.689.689 0 00-.54-.23h-.92v-2.73h.9a.66.66 0 00.67-.63.67.67 0 00-.66-.69h-.91v-2.76h.9a.69.69 0 00.69-.68.65.65 0 00-.09-.33.71.71 0 00-.65-.34h-.88a1.93 1.93 0 000-.24 5.7 5.7 0 01.08-.96 1.12 1.12 0 011-.87h11.33a1.23 1.23 0 011.27.9c.036.147.053.299.05.45v15a1.25 1.25 0 01-1.34 1.35h-11a1.252 1.252 0 01-1.37-1.33l.05-.71z"
        fill="#546B82"
      />
      <Path
        d="M13.532 14.387a4.38 4.38 0 000-.52 3.73 3.73 0 00-7.42.47.79.79 0 00.19.62.801.801 0 00.61.21h5.9a.75.75 0 00.57-.2.751.751 0 00.19-.58h-.04zm-6.03-.58a2.36 2.36 0 014.6 0h-4.6zm-.17-.12v-.19c0-.06.02.13 0 .19zm.97-1.43a.906.906 0 01.16-.11.907.907 0 00-.16.15v-.04zm4.98 1.64a3.389 3.389 0 00-.55-1.46c.298.436.49.936.56 1.46h-.01zm-.52 1.07h-5.89c-.44 0-.61-.18-.6-.62 0 .44.16.62.6.62h5.9-.01zM11.582 5.987a2.52 2.52 0 00-1.77-.78 2.7 2.7 0 00-1 .19 2.64 2.64 0 00-.81.55 2.44 2.44 0 00-.73 1.78 2.46 2.46 0 00.74 1.77 2.51 2.51 0 001.77.73 2.56 2.56 0 001.77-.74 2.49 2.49 0 00.73-1.77 2.51 2.51 0 00-.7-1.73zm-.71 2.22a1 1 0 01-.25.38 1.15 1.15 0 01-1.26.25 1 1 0 01-.37-.24 1 1 0 01-.25-.38 1 1 0 01-.09-.43 1.32 1.32 0 01.08-.44 1.39 1.39 0 01.25-.38 1.19 1.19 0 01.83-.34 1.14 1.14 0 01.81.34 1.13 1.13 0 01.25 1.24zm-3.33-.46c.002.456.137.9.39 1.28a2.32 2.32 0 01-.43-1.26l.04-.02zm1 1.91c.38.253.824.389 1.28.39a2.32 2.32 0 01-1.29-.37l.01-.02zm1.73.34a2.39 2.39 0 001.18-.63 2.39 2.39 0 01-1.19.65l.01-.02zm1.47-1c.25-.38.382-.825.38-1.28.007.47-.129.93-.39 1.32l.01-.04z"
        fill="#546B82"
      />
    </Svg>
  );
};

const Location = (props?: any) => {
  return (
    <Svg
      width={14}
      height={21}
      viewBox="0 0 14 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M13.39 16.37a4.294 4.294 0 00-.85-.68 7 7 0 00-2.19-.8l-.62-.13.24-.31.55-.69c.7-.89 1.43-1.82 2.06-2.8a7.43 7.43 0 001.24-4.76 6.9 6.9 0 00-5.07-6c-.3-.08-.6-.13-.9-.18L7.41 0H6.17l-.58.09a6.91 6.91 0 00-5.45 8 8.15 8.15 0 001.44 3.27c.59.81 1.22 1.62 1.82 2.4l.77 1c-.744.123-1.472.328-2.17.61a3.74 3.74 0 00-1.59 1.07 1.5 1.5 0 000 2.06 3.74 3.74 0 001 .77 9.602 9.602 0 003.52 1l.81.08h2.42l.82-.08a10.688 10.688 0 003.1-.79 3.72 3.72 0 001.34-.93 1.55 1.55 0 00-.03-2.18zm-6.6-.11c-.21-.28-.41-.56-.62-.83L5.05 14c-.66-.84-1.32-1.69-2-2.54A9.6 9.6 0 011.5 8.78a5.63 5.63 0 01.25-4.41A5.76 5.76 0 016.92 1.2a5.81 5.81 0 013 .87 5.63 5.63 0 012.64 3.91 5.88 5.88 0 01-.91 4.17c-.56.88-1.2 1.73-1.82 2.55l-.2.25c-.64.85-1.29 1.69-1.94 2.53l-.78 1-.12-.22zm-2.45-.31l.61-.12h.06l.84 1.13.53.71a.7.7 0 00.56.35.71.71 0 00.56-.35c.45-.61.9-1.22 1.37-1.83a8.839 8.839 0 012.9.8c.227.12.439.268.63.44a.58.58 0 01.23.39.6.6 0 01-.23.41 3.739 3.739 0 01-1.46.77c-1.4.425-2.859.62-4.32.58a12 12 0 01-4.16-.74 4.15 4.15 0 01-1-.58.59.59 0 01-.25-.42c0-.14.08-.29.27-.46a3.92 3.92 0 011.65-.83c.4-.09.81-.17 1.21-.25z"
        fill="#546B82"
      />
      <Path
        d="M9.9 6.84a2.89 2.89 0 00-.87-2.07 3 3 0 00-4.19 0 2.93 2.93 0 00-.63 3.19c.145.374.367.715.65 1 .284.281.625.5 1 .64a3 3 0 003.23-.64 2.89 2.89 0 00.81-2.12zm-1.19 0A1.78 1.78 0 016.95 8.6a1.76 1.76 0 01-1.25-.51 1.72 1.72 0 01-.49-1.24 1.74 1.74 0 01.08-.65 1.7 1.7 0 01.39-.57 1.61 1.61 0 01.53-.43 1.77 1.77 0 012.5 1.63v.01z"
        fill="#546B82"
      />
    </Svg>
  );
};

const RemoveAttachment = (props?: any) => {
  return (
    <Svg
      width={7}
      height={7}
      viewBox="0 0 7 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M6.25.75l-5.5 5.5m0-5.5l5.5 5.5"
        stroke="#fff"
        strokeLinecap="round"
      />
    </Svg>
  );
};

const DocumentAttachment = (props?: any) => {
  return (
    <Svg
      width={25}
      height={31}
      viewBox="0 0 25 31"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M15.167 1.382v5.851c0 .794 0 1.19.154 1.494.136.266.353.483.62.619.302.154.699.154 1.492.154h5.852m-8.118 12.75h-8.5M18 16.583H6.667m17-4.266v10.216c0 2.38 0 3.57-.464 4.48a4.25 4.25 0 01-1.857 1.857c-.909.463-2.1.463-4.48.463H7.8c-2.38 0-3.57 0-4.48-.463a4.25 4.25 0 01-1.857-1.857C1 26.103 1 24.913 1 22.533V7.8c0-2.38 0-3.57.463-4.48a4.25 4.25 0 011.858-1.857C4.23 1 5.42 1 7.8 1h4.55c1.04 0 1.56 0 2.048.117a4.25 4.25 0 011.229.51c.429.262.796.63 1.531 1.365l4.517 4.516c.735.735 1.103 1.103 1.365 1.532.233.38.405.795.51 1.228.117.49.117 1.01.117 2.049z"
        stroke="#fff"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const VideoAttachment = (props?: any) => {
  return (
    <Svg
      width={29}
      height={28}
      viewBox="0 0 29 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M0 23.304v-18.6c0-.074.041-.157.058-.231a5.067 5.067 0 012.97-3.97A11.628 11.628 0 014.68 0h18.7l.123.05a5.191 5.191 0 014.523 5.149v17.627A5.182 5.182 0 0122.859 28H5.199a5.174 5.174 0 01-5.05-4.01c-.058-.207-.1-.446-.149-.686zm1.931-14.45v13.774a3.301 3.301 0 003.441 3.45h17.28a3.3 3.3 0 003.442-3.434V8.854H1.93zm15.605-6.923l.09.165 3.442 4.654c.085.088.2.138.322.14H26.078V5.365a3.301 3.301 0 00-3.442-3.433h-5.1zM1.931 6.882h8.525l-.042-.115A1481.49 1481.49 0 006.94 2.07a.371.371 0 00-.264-.132H5.2a3.3 3.3 0 00-3.095 2.245 9.804 9.804 0 00-.173 2.698zm7.336-4.951l.091.165 3.433 4.638c.09.091.21.144.338.148h5.612l-.074-.123c-1.156-1.56-2.303-3.12-3.466-4.68a.512.512 0 00-.347-.14H9.267v-.008z"
        fill="#fff"
      />
      <Path
        d="M10.068 17.445v-4.29a.967.967 0 011.535-.9l7.427 4.283a.982.982 0 010 1.823l-7.427 4.275a.974.974 0 01-1.568-.908l.033-4.283zm1.939-2.731v5.471l4.737-2.732-4.737-2.74z"
        fill="#fff"
      />
    </Svg>
  );
};

const ArchiveAttachment = (props?: any) => {
  return (
    <Svg
      width={29}
      height={26}
      viewBox="0 0 29 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <G clipPath="url(#clip0_554_3328)">
        <Path
          d="M28.18 19.4c0 .137-.082.289-.137.427a2.563 2.563 0 01-2.466 1.763h-5.994v.882a2.576 2.576 0 11-5.152.096v-.978H3.408a2.59 2.59 0 01-2.755-2.755V3.679A2.576 2.576 0 013.408.924h5.856a2.755 2.755 0 012.08.868c.717.73 1.378 1.378 2.15 2.15a1.254 1.254 0 001.047.426h2.356a.867.867 0 01.964.965v2.48h.813a.854.854 0 010 1.708h-.8v1.722h.814a.87.87 0 01.683 1.513.868.868 0 01-.683.21h-.813v1.722h.758a.854.854 0 010 1.708h-.744v1.722h.785a.868.868 0 01.91.91v.813h5.855a.895.895 0 001.02-1.034V7.151c0-.702-.318-1.02-1.02-1.02h-4.891a.868.868 0 01-.854-1.17.813.813 0 01.785-.551h5.318a2.535 2.535 0 012.315 2.025.69.69 0 00.069.18V19.4zM16.14 16.493h-.827a.854.854 0 110-1.709h.8v-1.777h-.786a.87.87 0 01-.91-.854.87.87 0 01.896-.868h.8V9.604h-.772a.854.854 0 010-1.709h.758V6.132h-1.681a2.755 2.755 0 01-2.053-.84l-2.232-2.246a1.13 1.13 0 00-.868-.331h-5.87a.895.895 0 00-1.005 1.02V18.89a.882.882 0 001.006 1.006h11.022v-.772a.854.854 0 01.937-.95h.771l.014-1.681zm1.722 3.458H16.14v2.617a.826.826 0 00.854.8.855.855 0 00.854-.8c.028-.923.014-1.777.014-2.672v.055z"
          fill="#fff"
        />
      </G>
      <Defs>
        <ClipPath id="clip0_554_3328">
          <Path
            fill="#fff"
            transform="translate(.667 .965)"
            d="M0 0H27.5V24.0694H0z"
          />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

const AudioAttachment = (props?: any) => {
  return (
    <Svg
      width={29}
      height={29}
      viewBox="0 0 29 29"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M28.005.017a1.79 1.79 0 00-.49 0L10.317 4.455a1.063 1.063 0 00-.748.414 1.096 1.096 0 00-.215.836v12.066H7.126c-.694 0-1.373 0-2.005.112a5.456 5.456 0 00-3.763 1.887 5.616 5.616 0 00-1.346 4.034 5.595 5.595 0 001.86 3.818 5.435 5.435 0 003.976 1.366h.394a5.385 5.385 0 003.687-1.749 5.542 5.542 0 001.446-3.86V7.966a1.91 1.91 0 01.398-1.325 1.858 1.858 0 011.181-.694 488.18 488.18 0 006.933-1.747l2.306-.593 2.243-.56 1.074-.273 1.468-.385v11.057h-3.41a5.391 5.391 0 00-3.72 1.516 5.547 5.547 0 00-1.682 3.691 5.555 5.555 0 00.3 2.171 5.495 5.495 0 001.116 1.878c.493.543 1.089.98 1.752 1.284.663.303 1.38.468 2.107.484h.19a5.394 5.394 0 003.795-1.631A5.554 5.554 0 0029 18.973V1.187c0-.77-.332-1.17-.995-1.17zM9.338 23.667a3.482 3.482 0 01-1.061 2.262c-.62.594-1.436.93-2.287.944a3.4 3.4 0 01-2.25-.871 3.493 3.493 0 01-1.13-2.158 3.418 3.418 0 01.632-2.464 3.325 3.325 0 012.148-1.317 7.8 7.8 0 011.12 0h2.844V22c0 .577.015 1.106-.016 1.667zm17.577-4.181a3.347 3.347 0 01-1.107 2.102 3.257 3.257 0 01-2.21.814h-.125a3.354 3.354 0 01-2.182-.9 3.447 3.447 0 01-1.072-2.128A3.387 3.387 0 0120.796 17c.48-.69 1.2-1.17 2.013-1.344.679-.11 1.366-.159 2.053-.144h2.085V17.643c.031.614.02 1.23-.032 1.843z"
        fill="#fff"
      />
    </Svg>
  );
};

const HeaderDelete = (props?: any) => {
  return (
    <Svg
      width={23}
      height={23}
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M7.862 4.921c0-.422-.037-.814.007-1.196.117-.995.92-1.703 1.933-1.715a143.63 143.63 0 013.402 0c1.122.014 1.945.862 1.952 1.985v.926h.271c1.568 0 3.136 0 4.703.013.167-.002.331.03.485.094.29.131.441.482.373.785a.719.719 0 01-.678.574c-.366.01-.732.01-1.099 0-.152 0-.21.037-.22.2-.167 2.757-.337 5.514-.51 8.27-.09 1.435-.18 2.87-.272 4.305-.1 1.587-1.35 2.807-2.947 2.82-2.496.021-4.993.021-7.49 0-1.618-.012-2.854-1.27-2.947-2.894-.113-1.974-.259-3.947-.389-5.919-.114-1.73-.227-3.461-.337-5.193-.03-.47-.068-.94-.09-1.412-.006-.145-.066-.177-.196-.174-.312.006-.624 0-.936 0-.55 0-.882-.284-.877-.736.006-.452.339-.725.87-.726l4.703-.008.289.001zm9.682 1.513H5.52c0 .08-.003.155 0 .229l.244 4.193c.16 2.698.32 5.394.482 8.09.061 1 .658 1.581 1.655 1.582h2.855c1.469 0 2.938.004 4.407 0 .866 0 1.536-.577 1.59-1.384.133-1.967.25-3.934.372-5.902.1-1.61.202-3.22.305-4.83l.115-1.978zM9.312 4.903h4.385v-.746c0-.517-.122-.64-.651-.64h-2.032c-.404 0-.808-.005-1.211 0-.327.008-.488.175-.488.501-.006.29-.003.58-.003.885z"
        fill="#2E63CA"
      />
      <Path
        d="M7.85 13.46V9.577c0-.393.277-.7.641-.736a.723.723 0 01.8.562c.017.105.024.212.019.318v7.628c-.015.423-.337.74-.745.732a.732.732 0 01-.714-.74c-.004-1.293 0-2.587 0-3.88zM12.235 13.46v3.86c0 .394-.268.71-.624.756a.728.728 0 01-.81-.55 1.082 1.082 0 01-.025-.27V9.65c0-.488.29-.814.726-.816.437-.001.733.324.733.81v3.815zM15.158 13.437v3.882c0 .394-.268.71-.625.755a.728.728 0 01-.81-.549 1.12 1.12 0 01-.024-.27V9.648c0-.488.29-.814.728-.815.437-.001.732.325.732.81v3.793z"
        fill="#2E63CA"
      />
    </Svg>
  );
};

const HeaderMute = (props?: any) => {
  return (
    <Svg
      width={23}
      height={23}
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M8.273 2.907a5.75 5.75 0 018.977 4.76c0 2.013.259 3.595.621 4.822M5.998 5.997a5.748 5.748 0 00-.248 1.67c0 2.961-.747 4.989-1.582 6.33-.704 1.131-1.055 1.697-1.043 1.855.015.174.052.241.193.345.127.095.7.095 1.846.095h11.128m-7.328 3.833a3.819 3.819 0 002.536.958c.972 0 1.86-.361 2.536-.958m6.089 0L2.875 2.875"
        stroke="#2E63CA"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const HeaderHide = (props?: any) => {
  return (
    <Svg
      width={23}
      height={23}
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M10.295 4.88a8.23 8.23 0 011.205-.088c4.893 0 8.103 4.317 9.181 6.024.131.207.196.31.233.47.027.12.027.309 0 .428-.037.16-.103.264-.234.472a16.773 16.773 0 01-1.306 1.787M6.444 6.435c-2.072 1.406-3.478 3.359-4.124 4.38-.13.208-.196.311-.233.47-.027.12-.027.31 0 .43.036.158.102.262.232.469 1.079 1.707 4.29 6.024 9.181 6.024 1.973 0 3.672-.702 5.069-1.651M2.874 2.875l17.25 17.25M9.467 9.467a2.875 2.875 0 004.066 4.066"
        stroke="#2E63CA"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

const HeaderPin = (props?: any) => {
  return (
    <Svg
      width={23}
      height={23}
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}>
      <Path
        d="M16.946 9.686a4.63 4.63 0 01-.081.07c-.04.034-.071.06-.1.09l-.898.898a579.1 579.1 0 01-2.001 1.995c-.117.116-.143.208-.094.374.829 2.834.252 5.356-1.7 7.563-.384.434-.65.426-1.063.012m5.937-11.002l-.074.068.065.072m.009-.14l.066.075-.075.065m.009-.14l-.01.14m0 0l-.013.012c-.035.03-.06.051-.085.077l-.002.001h0l-.898.899c-.666.666-1.332 1.332-2.002 1.995h0a.272.272 0 00-.082.122.286.286 0 00.014.153h0c.839 2.867.253 5.425-1.72 7.657-.197.221-.384.357-.596.358-.21 0-.405-.132-.614-.341l.07-.071m0 0l-.07.07-4.245-4.244m4.316 4.174l-4.246-4.246m-.07.072l2.166-8.289c-2.85-.834-5.372-.233-7.57 1.749-.387.348-.38.62-.01.988l4.3 4.3c.043.044.085.09.138.147l.008.01-.08.06m1.048 1.035l-.087-.081-.014-.013-.052-.047m.153.14h-.001l.07-.07m-.07.07l.002.002.069-.073m-.07.072l2.194-8.385m-2.124 8.313l-.09-.083a8.852 8.852 0 01-.135-.126m0 0l-.07.071-3.115 3.117m3.185-3.188l-.069.073.071.067m-.002-.14l.07.071-.068.069M3.353 19.42a3.802 3.802 0 01-.312.298.54.54 0 01-.72-.037.544.544 0 01-.037-.718c.06-.072.124-.14.192-.204m.877.66l.07.072.002-.002m-.072-.07l.073.07h-.001m-.949-.73l3.078-3.076c.051-.045.104-.09.159-.131a16.05 16.05 0 01-.068-.074M2.476 18.76l-.068-.073-.001.001m.07.072l-.071-.07v-.002m3.239-3.21l-.004-.003c-.051-.056-.091-.1-.134-.142h0l-4.3-4.3s0 0 0 0C1.018 10.843.9 10.66.9 10.46c0-.2.122-.38.321-.56 2.224-2.005 4.783-2.615 7.666-1.771m-3.242 7.35a3.147 3.147 0 00-.158.13h0l-.004.004-3.076 3.075M8.887 8.13a.363.363 0 00.177.019c.04-.009.084-.033.143-.092.714-.722 1.434-1.442 2.153-2.16l.686-.687h0c.041-.04.08-.081.134-.139l.005-.004-.072-.06c-.112-.093-.226-.188-.323-.293a2.257 2.257 0 01.048-3.129c.841-.852 2.213-.932 3.106-.106.6.556 1.179 1.141 1.755 1.724.242.245.483.488.725.73h0l.743.74c.744.74 1.488 1.48 2.225 2.23 1.01 1.027.933 2.577-.166 3.437a2.255 2.255 0 01-2.91-.103s0 0 0 0L8.887 8.13zm-6.48 10.56c-.071.066-.138.137-.2.211h0v.002a.644.644 0 00.043.85h.001a.64.64 0 00.852.045h0l.002-.002c.113-.095.22-.197.32-.305m0 0l3.111-3.113.004-.004m5.135 2.94h0c1.334-1.912 1.626-3.963.85-6.164a1.04 1.04 0 01-.074-.46.713.713 0 01.222-.43v-.001c.727-.722 1.451-1.446 2.175-2.17l1.553-1.551-4.726 10.776zm0 0c-.041.059-.087.114-.136.173l-.01.013m.146-.186l.082.057a2.783 2.783 0 01-.142.181l-.032.039m0 0l-.003-.003.018-.019-.07-.07m.055.091l-.003-.002-.052.052m.055-.05a.495.495 0 01-.055.05m0-.14L2.494 10.46l.256-.175c.254-.174.504-.346.773-.488h0c1.669-.884 3.4-.993 5.183-.377h0c.08.028.158.055.234.085h0c.148.061.292.078.43.046a.772.772 0 00.372-.22M11.529 19.5l6.564-10.292c-.112-.109-.222-.22-.333-.331h0a30.55 30.55 0 00-.334-.333m-7.685.79c1.241-1.241 2.482-2.484 3.722-3.727.158-.157.249-.328.248-.511 0-.183-.091-.355-.247-.514M9.741 9.332l-.071-.07m.07.07l-.07-.07m3.794-4.68s0 0 0 0l-.071.07.071-.07zm0 0c-.107-.11-.216-.218-.324-.326l-.01-.009c-.11-.11-.221-.22-.33-.332h0c-.429-.44-.435-1.035-.045-1.43.39-.396 1-.396 1.426.028 1.771 1.765 3.54 3.535 5.308 5.307l.07-.07-.07.07c.426.428.432 1.034.032 1.428-.4.394-.988.388-1.428-.041l-.07.072-.334-.332c-.11-.112-.22-.223-.333-.333m0 0l.07-.07v-.001m-.07.071l.07-.071s0 0 0 0m-.07.071l.07-.071m0 0c-.161-.158-.332-.252-.514-.254-.183-.002-.352.09-.51.248l1.024.006zm-7.756.719c-.204.204-.427.26-.694.152a4.16 4.16 0 00-.238-.087l.932-.065zm1.858 10.377l-.061-.08a.383.383 0 00.042-.036l.019.116z"
        fill="#2E63CA"
        stroke="#2E63CA"
        strokeWidth={0.2}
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
  Microphone,
  MutedBell,
  Bell,
  InviteFriend,
  ChevronLeft,
  Phone,
  Lock,
  Close,
  BlueWarning,
  Cloud,
  QRCode,
  LogOut,
  RedWarning,
  RoundFingerprint,
  LargeBlueCheckmark,
  PenWriting,
  AvatarPlaceholder,
  Search,
  LeftArrow,
  WhiteCheckmark,
  Cancel,
  ReplyToMessage,
  CopyMessage,
  ReactToMessage,
  PinMessage,
  DeleteItem,
  ReloadQRCode,
  Help,
  Trash,
  Gift,
  LockProfile,
  BluePaperClip,
  Image,
  File,
  Camera,
  Contacts,
  Location,
  RemoveAttachment,
  DocumentAttachment,
  VideoAttachment,
  ArchiveAttachment,
  AudioAttachment,
  PlayAudioRecording,
  PauseAudioRecording,
  HeaderDelete,
  HeaderMute,
  HeaderHide,
  HeaderPin,
};
