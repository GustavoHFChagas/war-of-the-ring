import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

const baseProps = (size: number | string = 24, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 32 32',
  fill: 'none',
  xmlns: 'http://www.w3.org/2000/svg',
  className,
});

/** Shadow Character Die: Curved Morgul Blade / Nazgûl Dagger */
export const ShadowCharacterIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M17.5 3.5L19.5 6.5L17.5 8.5H22.5L21 10.5H18.2C18.5 14 21.5 18 19 24.5C17.8 27.3 15.6 28.8 14 29.5C15.5 25.5 15.2 21.5 13.5 17.5C12.7 15.5 13.4 12.2 14.3 10.5H11L12.2 8.5H15L14 6.2L17.5 3.5Z"
      fill="currentColor"
    />
    <path d="M16.2 12.2C17 15.5 18.2 19.2 16.5 24.2" stroke="rgba(0,0,0,0.45)" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/** Shadow Army Die: Tattered Mordor War Banner */
export const ShadowArmyIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M16 3L17.6 7H24L21.8 9.2H10.2L8 7H14.4L16 3Z" fill="currentColor" />
    <path
      d="M10.5 10H21.5V19.5C21.5 22 20.5 25 19.2 27.5C18.2 25.4 17.4 24.5 16.2 26.8L15.6 29L14.5 25.5C13.5 24 12.6 25.2 11.8 27C10.8 24.5 10.5 22 10.5 19.5V10Z"
      fill="currentColor"
    />
    <path d="M13.5 14.5C14.8 13.3 17.2 13.3 18.5 14.5C17.2 15.7 14.8 15.7 13.5 14.5Z" fill="rgba(0,0,0,0.55)" />
    <ellipse cx="16" cy="14.5" rx="0.8" ry="1.4" fill="currentColor" />
  </svg>
);

/** Shadow Muster Die: Sauron Spiked Iron Crown / Helm */
export const ShadowMusterIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M16 3L18.2 13.5L22.5 6.5L21.5 16.5L25.5 11.5L23.5 22.5L21 28L18.5 23.5H13.5L11 28L8.5 22.5L6.5 11.5L10.5 16.5L9.5 6.5L13.8 13.5L16 3Z"
      fill="currentColor"
    />
    <path d="M11.8 20.2L14.8 21.5L12.5 22.6L11.8 20.2Z" fill="rgba(0,0,0,0.65)" />
    <path d="M20.2 20.2L17.2 21.5L19.5 22.6L20.2 20.2Z" fill="rgba(0,0,0,0.65)" />
  </svg>
);

/** Shadow Muster / Army Hybrid Die */
export const ShadowMusterArmyIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M9.5 4.5L11 12L13.5 7.5L13.2 15L15 12L14 21.5L12 25.5L10.8 22.5H8.2L7 25.5L5 21.5L4 12L5.8 15L5.5 7.5L8 12L9.5 4.5Z"
      fill="currentColor"
    />
    <path d="M22.5 4.5L23.7 7.5H28L26.5 9.3H18.5L17 7.5H21.3L22.5 4.5Z" fill="currentColor" />
    <path
      d="M18.6 10.2H26.4V18.8C26.4 21.2 25.6 24 24.5 26C23.7 24.2 23 23.8 22.2 26.8L21.3 23.8C20.4 23 19.8 24.2 19.2 25.6C18.7 23.6 18.6 21 18.6 18.8V10.2Z"
      fill="currentColor"
    />
  </svg>
);

/** Shadow Event Die: Dark Palantír Seeing-Stone */
export const ShadowEventIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <circle cx="16" cy="14" r="9.5" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.16" />
    <path d="M9.5 14C11.8 10.8 20.2 10.8 22.5 14C20.2 17.2 11.8 17.2 9.5 14Z" fill="currentColor" />
    <ellipse cx="16" cy="14" rx="1.2" ry="3.2" fill="#0d0b09" />
    <path d="M9 26.5C11.5 24 20.5 24 23 26.5L24.5 28.5H7.5L9 26.5Z" fill="currentColor" />
  </svg>
);

/** Eye of Sauron: The Lidless Eye */
export const EyeOfSauronIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M2.5 16C6.5 8.8 11.2 6 16 6C20.8 6 25.5 8.8 29.5 16C25.5 23.2 20.8 26 16 26C11.2 26 6.5 23.2 2.5 16Z"
      stroke="currentColor"
      strokeWidth="2.1"
      fill="currentColor"
      fillOpacity="0.18"
    />
    <path
      d="M6.5 16C9.5 11.2 12.8 9.2 16 9.2C19.2 9.2 22.5 11.2 25.5 16C22.5 20.8 19.2 22.8 16 22.8C12.8 22.8 9.5 20.8 6.5 16Z"
      fill="currentColor"
      fillOpacity="0.88"
    />
    <path d="M16 9.6C17.6 12.2 17.6 19.8 16 22.4C14.4 19.8 14.4 12.2 16 9.6Z" fill="#0d0b09" />
  </svg>
);

/** Free Peoples Character Die: Andúril / Elven Broadsword */
export const FreeCharacterIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M16 3L18.5 7.5L17.6 21H14.4L13.5 7.5L16 3Z" fill="currentColor" />
    <path d="M9.5 20.5H22.5L21 22.8H11L9.5 20.5Z" fill="currentColor" />
    <rect x="14.7" y="22.8" width="2.6" height="4.2" fill="currentColor" />
    <circle cx="16" cy="28" r="2" fill="currentColor" />
    <path d="M16 6V19.5" stroke="rgba(0,0,0,0.35)" strokeWidth="1" />
  </svg>
);

/** Free Peoples Army Die: Gondor / West Standard Banner */
export const FreeArmyIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <rect x="7.5" y="4" width="2.2" height="24.5" rx="1" fill="currentColor" />
    <path
      d="M10.5 6.5H25L21.5 12L25 17.5H10.5V6.5Z"
      fill="currentColor"
    />
    <path d="M15.5 9.2L16.3 11.2L18.4 11.4L16.8 12.7L17.3 14.8L15.5 13.7L13.7 14.8L14.2 12.7L12.6 11.4L14.7 11.2L15.5 9.2Z" fill="#0d1520" />
  </svg>
);

/** Free Peoples Muster Die: Winged Gondorian / Elven Helm */
export const FreeMusterIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M16 4C11.2 4 8.5 8 8.5 13.5V22.5L13 27.5V19.5H19V27.5L23.5 22.5V13.5C23.5 8 20.8 4 16 4Z"
      fill="currentColor"
    />
    <path d="M8.5 12L3.5 6.5L5.5 15L8.5 16.5V12Z" fill="currentColor" opacity="0.85" />
    <path d="M23.5 12L28.5 6.5L26.5 15L23.5 16.5V12Z" fill="currentColor" opacity="0.85" />
    <path d="M14.8 11H17.2V19.5H14.8V11Z" fill="#0d1520" />
  </svg>
);

/** Free Peoples Muster / Army Hybrid Die */
export const FreeMusterArmyIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M9.5 6C6.4 6 4.8 8.6 4.8 12.5V20L7.8 23.5V17.5H11.2V23.5L14.2 20V12.5C14.2 8.6 12.6 6 9.5 6Z"
      fill="currentColor"
    />
    <rect x="17.5" y="6" width="1.9" height="20.5" rx="0.9" fill="currentColor" />
    <path d="M20 7.5H28.5L26.2 12L28.5 16.5H20V7.5Z" fill="currentColor" />
  </svg>
);

/** Free Peoples Event Die: Luminous Palantír */
export const FreeEventIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <circle cx="16" cy="14" r="9.2" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.16" />
    <path
      d="M16 8.5L17.4 12.6L21.5 14L17.4 15.4L16 19.5L14.6 15.4L10.5 14L14.6 12.6L16 8.5Z"
      fill="currentColor"
    />
    <path d="M9.5 26.2C11.8 24 20.2 24 22.5 26.2L24 28.5H8L9.5 26.2Z" fill="currentColor" />
  </svg>
);

/** Will of the West Die: The White Tree of Gondor & Seven Stars */
export const WillOfTheWestIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M16 28V12M16 20C13 18.5 10.5 16.2 9.5 13M16 18C19 16.5 21.5 14.2 22.5 11M16 14C14 12.5 12.8 10.5 12.5 8.5M16 14C18 12.5 19.2 10.5 19.5 8.5M12 28H20"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="4.5" r="1.3" fill="currentColor" />
    <circle cx="10.2" cy="6.2" r="1.1" fill="currentColor" />
    <circle cx="21.8" cy="6.2" r="1.1" fill="currentColor" />
    <circle cx="6.2" cy="10.2" r="1.1" fill="currentColor" />
    <circle cx="25.8" cy="10.2" r="1.1" fill="currentColor" />
    <circle cx="8" cy="17.2" r="1" fill="currentColor" />
    <circle cx="24" cy="17.2" r="1" fill="currentColor" />
  </svg>
);

/** The One Ring */
export const OneRingIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="4" />
    <path
      d="M8.5 14.5C11 17 21 17 23.5 14.5"
      stroke="#0d0b09"
      strokeWidth="1.1"
      strokeDasharray="2 1.6"
      strokeLinecap="round"
    />
  </svg>
);

/** Elven Ring of Power (Vilya / Narya / Nenya) */
export const ElvenRingIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <circle cx="16" cy="18" r="8.5" stroke="currentColor" strokeWidth="2.8" />
    <path d="M16 4.5L19.5 9.5L16 13.5L12.5 9.5L16 4.5Z" fill="currentColor" />
    <path d="M10.5 8.5L13 10.5M21.5 8.5L19 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/** Flaming Eye Counter (Shadow side of Elven Ring) */
export const FlamingEyeTokenIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M16 3L29 16L16 29L3 16L16 3Z" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.18" />
    <path d="M8.5 16C11.5 12 20.5 12 23.5 16C20.5 20 11.5 20 8.5 16Z" fill="currentColor" />
    <ellipse cx="16" cy="16" rx="1.4" ry="3.6" fill="#0d0b09" />
  </svg>
);

/** Leaf of Lórien / Fellowship Brooch */
export const FellowshipLeafIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M25.5 5.5C15.5 6 8.5 11.5 6.5 22.5C11.5 23.5 19.5 22.5 23.5 15.5C25.5 12 25.8 8.2 25.5 5.5Z"
      fill="currentColor"
      fillOpacity="0.85"
      stroke="currentColor"
      strokeWidth="1.4"
    />
    <path d="M5.5 26.5C10 21 15.5 15.5 23 8.5" stroke="#0d0b09" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M12.5 19.2L17.5 18M16 15.5L20.5 13.8" stroke="#0d0b09" strokeWidth="1.1" strokeLinecap="round" />
  </svg>
);

/** Stronghold Bastion Fortress */
export const StrongholdIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M5 27V11H8V14H11V8H14V11H18V8H21V14H24V11H27V27H19V21C19 19.3 17.7 18 16 18C14.3 18 13 19.3 13 21V27H5Z"
      fill="currentColor"
    />
    <path d="M16 3L18.5 7H13.5L16 3Z" fill="currentColor" />
  </svg>
);

/** City Tower */
export const CityIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M6 27V15H11V10L16 6L21 10V15H26V27H18.5V22H13.5V27H6Z"
      fill="currentColor"
    />
    <rect x="14.5" y="13" width="3" height="4" rx="1.5" fill="#0d0b09" />
  </svg>
);

/** Witch-king Iron Crown of Angmar */
export const WitchKingIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M4 25L6.5 11L11.5 18L16 4L20.5 18L25.5 11L28 25H4Z"
      fill="currentColor"
    />
    <rect x="6" y="26.5" width="20" height="2" rx="1" fill="currentColor" />
  </svg>
);

/** White Hand of Saruman */
export const SarumanIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path
      d="M11 28V19.5L7.5 15.5C6.8 14.7 7.6 13.4 8.6 14L11 15.6V7.5C11 6.5 12.6 6.5 12.6 7.5V14H14.2V5.5C14.2 4.5 15.9 4.5 15.9 5.5V14H17.5V6.8C17.5 5.8 19.2 5.8 19.2 6.8V14.5H20.8V9.5C20.8 8.5 22.5 8.5 22.5 9.5V19.5C22.5 23.5 20.5 26 19.5 28H11Z"
      fill="currentColor"
    />
  </svg>
);

/** Mouth of Sauron Helm */
export const MouthOfSauronIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M9 14C9 8.5 12 4.5 16 4.5C20 4.5 23 8.5 23 14V25.5L16 28.5L9 25.5V14Z" fill="currentColor" />
    <path d="M10.5 19H21.5V21.5L19.5 23L17.5 21.5L16 23L14.5 21.5L12.5 23L10.5 21.5V19Z" fill="#0d0b09" />
    <path d="M12 12H20" stroke="#0d0b09" strokeWidth="2" />
  </svg>
);

/** Gandalf's Staff */
export const GandalfIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M16 12.5V29" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M11 8.5C11 5.5 13.2 3.5 16 3.5C18.8 3.5 21 5.5 21 8.5C21 11.2 19 13 16 13C13 13 11 11.2 11 8.5Z" stroke="currentColor" strokeWidth="2" />
    <path d="M16 5.5L17.5 8.5L16 11.2L14.5 8.5L16 5.5Z" fill="currentColor" />
  </svg>
);

/** Aragorn Crown of Elessar */
export const AragornIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M5 24L8 12L13 17L16 7L19 17L24 12L27 24H5Z" fill="currentColor" />
    <circle cx="16" cy="4.5" r="1.8" fill="currentColor" />
    <path d="M6 26.5H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/** Hunt Reveal Icon */
export const HuntRevealIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" />
    <path d="M7.5 16C10.5 11.5 21.5 11.5 24.5 16C21.5 20.5 10.5 20.5 7.5 16Z" fill="currentColor" />
    <circle cx="16" cy="16" r="2.6" fill="#0d0b09" />
  </svg>
);

/** Hunt Stop Seal (Mordor Track) */
export const HuntStopIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <polygon points="11,4 21,4 28,11 28,21 21,28 11,28 4,21 4,11" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.2" />
    <path d="M11 11L21 21M21 11L11 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

/** Crossed Combat Swords */
export const CombatSwordsIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M6 6L22 22M20 24L25 25L24 20M18 22L22 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 6L10 22M12 24L7 25L8 20M14 22L10 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Queller Bot Compass / Automaton Eye */
export const QuellerBotIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <path d="M16 3L20 12L29 16L20 20L16 29L12 20L3 16L12 12L16 3Z" stroke="currentColor" strokeWidth="1.9" fill="currentColor" fillOpacity="0.15" />
    <circle cx="16" cy="16" r="4.5" fill="currentColor" />
    <ellipse cx="16" cy="16" rx="1.2" ry="3.2" fill="#0d0b09" />
  </svg>
);

/** Solo Cards Deck Fan */
export const SoloCardsIcon: React.FC<IconProps> = ({ size = 24, className, ...props }) => (
  <svg {...baseProps(size, className)} {...props}>
    <rect x="6" y="7" width="12" height="18" rx="2" transform="rotate(-10 12 16)" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.14" />
    <rect x="12" y="6" width="13" height="19" rx="2" stroke="currentColor" strokeWidth="2" fill="#171310" />
    <path d="M18.5 11.5L21 15.5L18.5 19.5L16 15.5L18.5 11.5Z" fill="currentColor" />
  </svg>
);

/** Helper to render any Action Die face icon by faction and face type */
export type ShadowDieFace = 'character' | 'army' | 'muster' | 'muster_army' | 'event' | 'eye';
export type FreePeoplesDieFace = 'character' | 'muster' | 'muster_army' | 'event' | 'will_of_the_west';

export const ShadowDieFaceIcon: React.FC<{ face: ShadowDieFace; size?: number; className?: string }> = ({
  face,
  size = 24,
  className,
}) => {
  switch (face) {
    case 'character':
      return <ShadowCharacterIcon size={size} className={className} />;
    case 'army':
      return <ShadowArmyIcon size={size} className={className} />;
    case 'muster':
      return <ShadowMusterIcon size={size} className={className} />;
    case 'muster_army':
      return <ShadowMusterArmyIcon size={size} className={className} />;
    case 'event':
      return <ShadowEventIcon size={size} className={className} />;
    case 'eye':
      return <EyeOfSauronIcon size={size} className={className} />;
  }
};

export const FreePeoplesDieFaceIcon: React.FC<{ face: FreePeoplesDieFace; size?: number; className?: string }> = ({
  face,
  size = 24,
  className,
}) => {
  switch (face) {
    case 'character':
      return <FreeCharacterIcon size={size} className={className} />;
    case 'muster':
      return <FreeMusterIcon size={size} className={className} />;
    case 'muster_army':
      return <FreeMusterArmyIcon size={size} className={className} />;
    case 'event':
      return <FreeEventIcon size={size} className={className} />;
    case 'will_of_the_west':
      return <WillOfTheWestIcon size={size} className={className} />;
  }
};
