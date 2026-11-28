// import React from 'react';
// import Svg, { Rect, Path, Circle, Text as SvgText } from 'react-native-svg';
// import { colors } from './theme';
// export function Icon({name,size=22,color=colors.navy}:{name:'search'|'bus'|'back'|'arrow'|'bell'|'close'|'check'|'user'|'lock'|'eye'|'eye-off'|'google';size?:number;color?:string}) {
//   return <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round">
//     {name==='search'?


import React from 'react';
import Svg, {
  Rect,
  Path,
  Circle,
} from 'react-native-svg';

import { colors } from './theme';

// ==========================================
// Shared Application Icons
// ==========================================

type IconName =
  | 'search'
  | 'bus'
  | 'back'
  | 'arrow'
  | 'bell'
  | 'close'
  | 'check'
  | 'user'
  | 'lock'
  | 'eye'
  | 'eye-off'
  | 'google';

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
};

export function Icon({
  name,
  size = 22,
  color = colors.navy,
}: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'search' ? (
        <>
          <Circle cx="10.5" cy="10.5" r="6.5" />
          <Path d="M15.5 15.5L21 21" />
        </>
      ) : name === 'bus' ? (
        <>
          <Rect
            x="5"
            y="3"
            width="14"
            height="16"
            rx="3"
          />
          <Path d="M5 11h14M8 19v2m8-2v2M8 15h1m6 0h1M8 6h8" />
        </>
      ) : name === 'bell' ? (
        <Path d="M6 16V9a6 6 0 0 1 12 0v7l2 2H4l2-2ZM10 21h4" />
      ) : name === 'back' ? (
        <Path d="m10 5-7 7 7 7M3 12h18" />
      ) : name === 'arrow' ? (
        <Path d="m14 5 7 7-7 7M3 12h18" />
      ) : name === 'close' ? (
        <Path d="m6 6 12 12M18 6 6 18" />
      ) : name === 'check' ? (
        <Path d="m5 12 4 4L19 6" />
      ) : name === 'user' ? (
        <>
          <Path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <Circle cx="12" cy="7" r="4" />
        </>
      ) : name === 'lock' ? (
        <>
          <Rect
            x="3"
            y="11"
            width="18"
            height="11"
            rx="2"
            ry="2"
          />
          <Path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </>
      ) : name === 'eye' ? (
        <>
          <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <Circle cx="12" cy="12" r="3" />
        </>
      ) : name === 'eye-off' ? (
        <>
          <Path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
          <Path d="m1 1 22 22" />
        </>
      ) : (
        <>
          <Circle cx="12" cy="12" r="10" />
          <Path d="M12 8v8m-4-4h8" />
        </>
      )}
    </Svg>
  );
}

// ==========================================
// Original TransitLK Bus Artwork
// Retained temporarily for compatibility
// ==========================================

// export function BusArtwork() {
//   return (
//     <Svg
//       width="100%"
//       height="100%"
//       viewBox="0 0 344 210"
//       accessibilityLabel="A teal TransitLK bus travelling through the city"
//       role="img"
//     >
//       <Rect
//         width="344"
//         height="210"
//         rx="22"
//         fill={colors.mint}
//       />

//       <Circle
//         cx="277"
//         cy="43"
//         r="23"
//         fill="#FFCCA9"
//       />

//       <Path
//         d="M16 176H326"
//         stroke="#8FCEC3"
//         strokeWidth="3"
//         strokeLinecap="round"
//       />

//       <Rect x="12" y="128" width="30" height="35" rx="4" fill="#B6DDD8" />

//       <Rect x="58" y="109" width="30" height="54" rx="4" fill="#B6DDD8" />

//       <Rect x="104" y="90" width="29" height="73" rx="4" fill="#B6DDD8" />

//       <Rect x="241" y="90" width="28" height="73" rx="4" fill="#B6DDD8" />

//       <Rect x="284" y="128" width="30" height="35" rx="4" fill="#B6DDD8" />

//       {[20, 65, 112, 249, 292].map((x, i) => (
//         <React.Fragment key={x}>
//           <Rect
//             x={x}
//             y={[135, 116, 97, 97, 135][i]}
//             width="5"
//             height="7"
//             rx="1"
//             fill="#EAF9F5"
//           />

//           <Rect
//             x={x}
//             y={[148, 129, 110, 110, 148][i]}
//             width="5"
//             height="6"
//             rx="1"
//             fill="#EAF9F5"
//           />
//         </React.Fragment>
//       ))}

//       <Rect
//         x="67"
//         y="106"
//         width="201"
//         height="64"
//         rx="13"
//         fill="#008783"
//       />

//       <Rect
//         x="78"
//         y="116"
//         width="148"
//         height="27"
//         rx="7"
//         fill="#A0EFE0"
//       />

//       <Path
//         d="M113 116v27m38-27v27m38-27v27"
//         stroke="#008783"
//         strokeWidth="4"
//       />

//       <Rect
//         x="232"
//         y="116"
//         width="24"
//         height="49"
//         rx="6"
//         fill="#12304A"
//       />

//       <SvgText
//         x="89"
//         y="159"
//         fontFamily="Arial"
//         fontSize="10"
//         fontWeight="bold"
//         fill="white"
//       >
//         TransitLK
//       </SvgText>

//       <Circle cx="102" cy="172" r="13" fill="#12304A" />
//       <Circle cx="102" cy="172" r="5" fill="#DAF5EF" />

//       <Circle cx="235" cy="172" r="13" fill="#12304A" />
//       <Circle cx="235" cy="172" r="5" fill="#DAF5EF" />
//     </Svg>
//   );
// }

// ==========================================
// FindIt Welcome Screen Artwork
// ==========================================


export function FindItArtwork() {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 344 210"
      accessibilityLabel="FindIt lost and found bag with a magnifying glass"
      role="img"
    >
      {/* Background */}
      <Rect
        width="344"
        height="210"
        rx="22"
        fill={colors.mint}
      />

      {/* Decorative elements */}
      <Circle cx="277" cy="43" r="23" fill="#BFD9FF" />
      <Circle cx="58" cy="55" r="14" fill="#A9CBFF" />

      <Rect
        x="24"
        y="134"
        width="38"
        height="28"
        rx="5"
        fill="#BFD9FF"
      />

      <Path
        d="M25 180H319"
        stroke="#A9CBFF"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Bag handle */}
      <Path
        d="M132 62V49Q132 38 144 38H166Q178 38 178 49V62"
        stroke="#123B70"
        strokeWidth="7"
        fill="none"
      />

      {/* Bag */}
      <Rect
        x="99"
        y="61"
        width="112"
        height="112"
        rx="20"
        fill={colors.teal}
      />

      {/* Bag pocket */}
      <Rect
        x="119"
        y="120"
        width="72"
        height="38"
        rx="9"
        fill="#BFD9FF"
      />

      <Path
        d="M129 132H181"
        stroke={colors.teal}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Magnifying glass */}
      <Circle
        cx="223"
        cy="102"
        r="39"
        fill="#FFFFFF"
        fillOpacity={0.88}
        stroke="#123B70"
        strokeWidth="8"
      />

      {/* Magnifying glass handle */}
      <Path
        d="M250 130L282 163"
        stroke="#123B70"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Found item check mark */}
      <Path
        d="M207 102L219 114L240 90"
        stroke={colors.teal}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Decorative sparkles */}
      <Path
        d="M80 83v16m-8-8h16M294 94v16m-8-8h16"
        stroke={colors.teal}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Svg>
  );
}
