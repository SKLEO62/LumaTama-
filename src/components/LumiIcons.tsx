import React from 'react';

export interface IconProps {
  className?: string;
  size?: number;
}

const s = (size = 22) => ({ width: size, height: size });

export const PawLogoIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltPaw" x1="0" y1="0" x2="32" y2="32">
        <stop offset="0%" stopColor="#ff9cf8" />
        <stop offset="100%" stopColor="#a652ff" />
      </linearGradient>
    </defs>
    <ellipse cx="16" cy="20.5" rx="6.5" ry="5.5" fill="url(#ltPaw)" />
    <ellipse cx="7.5" cy="14" rx="2.8" ry="3.6" transform="rotate(-18 7.5 14)" fill="url(#ltPaw)" />
    <ellipse cx="13" cy="9.2" rx="2.7" ry="3.7" transform="rotate(-7 13 9.2)" fill="url(#ltPaw)" />
    <ellipse cx="19" cy="9.2" rx="2.7" ry="3.7" transform="rotate(7 19 9.2)" fill="url(#ltPaw)" />
    <ellipse cx="24.5" cy="14" rx="2.8" ry="3.6" transform="rotate(18 24.5 14)" fill="url(#ltPaw)" />
    <ellipse cx="14.5" cy="18.8" rx="2.2" ry="1.2" fill="#ffffff" opacity="0.45" />
  </svg>
);

export const CoinIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltCoinOuter" x1="0" y1="0" x2="28" y2="28">
        <stop offset="0%" stopColor="#ffe77a" />
        <stop offset="50%" stopColor="#ffb82e" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>
    <circle cx="14" cy="14" r="12" fill="url(#ltCoinOuter)" stroke="#fff3a8" strokeWidth="1.5" />
    <circle cx="14" cy="14" r="8.2" stroke="#b45309" strokeWidth="1.2" fill="#fbbf24" opacity="0.55" />
    <path d="M14 8.5l1.6 3.5 3.8.5-2.8 2.6.7 3.7L14 16.9l-3.3 1.9.7-3.7-2.8-2.6 3.8-.5L14 8.5z" fill="#fff7c2" />
  </svg>
);

export const GemIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltGem" x1="4" y1="4" x2="24" y2="24">
        <stop offset="0%" stopColor="#9bf6ff" />
        <stop offset="50%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#6366f1" />
      </linearGradient>
    </defs>
    <polygon points="8,5 20,5 25,11 14,24 3,11" fill="url(#ltGem)" stroke="#ccfaff" strokeWidth="1.3" strokeLinejoin="round" />
    <polygon points="8,5 14,11 20,5" fill="#e0f7ff" opacity="0.65" />
    <path d="M3 11h22M14 24l-5-13M14 24l5-13" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1" />
  </svg>
);

export const HeartIcon: React.FC<IconProps & { color?: string }> = ({ className = '', size = 20, color }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltHeart" x1="4" y1="4" x2="24" y2="24">
        <stop offset="0%" stopColor={color || '#ff85e4'} />
        <stop offset="100%" stopColor={color || '#ec2f9d'} />
      </linearGradient>
    </defs>
    <path d="M14 24s-9.5-5.7-9.5-12.5C4.5 7.9 7.2 5 10.6 5c1.9 0 3.4 1 3.4 1s1.5-1 3.4-1c3.4 0 6.1 2.9 6.1 6.5C23.5 18.3 14 24 14 24z" fill="url(#ltHeart)" stroke="#ffd1f6" strokeWidth="1.2" />
    <ellipse cx="9.6" cy="9.5" rx="2.1" ry="1.3" transform="rotate(-25 9.6 9.5)" fill="#fff" opacity="0.55" />
  </svg>
);

export const DoubleHeartIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <path d="M12 22s-7.5-4.5-7.5-9.8C4.5 9.3 6.7 7 9.4 7c1.5 0 2.6.8 2.6.8s1.1-.8 2.6-.8c2.7 0 4.9 2.3 4.9 5.2C19.5 17.5 12 22 12 22z" fill="#f472b6" stroke="#ffd4ec" strokeWidth="1.1" />
    <path d="M20.5 15.5s-4.5-2.8-4.5-5.8c0-1.7 1.3-3 2.9-3 .9 0 1.6.5 1.6.5s.7-.5 1.6-.5c1.6 0 2.9 1.3 2.9 3 0 3-4.5 5.8-4.5 5.8z" fill="#ff9cf8" stroke="#fff" strokeWidth="0.9" />
  </svg>
);

export const SparkleIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltSpark" x1="2" y1="2" x2="26" y2="26">
        <stop offset="0%" stopColor="#9bf6ff" />
        <stop offset="50%" stopColor="#e879f9" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
    </defs>
    <path d="M14 2c1.2 6.8 5.2 10.8 12 12-6.8 1.2-10.8 5.2-12 12-1.2-6.8-5.2-10.8-12-12 6.8-1.2 10.8-5.2 12-12z" fill="url(#ltSpark)" stroke="#f5d0fe" strokeWidth="0.9" />
  </svg>
);

export const StarIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltStar" x1="4" y1="3" x2="24" y2="25">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <path d="M14 3l3.1 6.7 7.4.9-5.4 5.1 1.4 7.3L14 19.4 7.5 23l1.4-7.3-5.4-5.1 7.4-.9L14 3z" fill="url(#ltStar)" stroke="#fff9c4" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

export const MoonIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltMoon" x1="4" y1="4" x2="24" y2="24">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <path d="M19.8 18.2A8.8 8.8 0 0 1 10.2 6.5a9.2 9.2 0 1 0 12.1 12.1 8.9 8.9 0 0 1-2.5-.4z" fill="url(#ltMoon)" stroke="#fff7c2" strokeWidth="1.1" strokeLinejoin="round" />
    <circle cx="20.5" cy="8.5" r="1.4" fill="#fff7c2" />
    <circle cx="23.5" cy="12" r="0.9" fill="#9bf6ff" />
  </svg>
);

export const SunIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <circle cx="14" cy="14" r="6" fill="#fde047" stroke="#fef9c3" strokeWidth="1.2" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
      <line
        key={deg}
        x1="14" y1="3" x2="14" y2="5.5"
        stroke="#fde047" strokeWidth="2" strokeLinecap="round"
        transform={`rotate(${deg} 14 14)`}
      />
    ))}
  </svg>
);

export const SunsetIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltSunset" x1="0" y1="6" x2="0" y2="22">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="100%" stopColor="#f472b6" />
      </linearGradient>
    </defs>
    <path d="M7 18a7 7 0 1 1 14 0" fill="url(#ltSunset)" />
    <line x1="3" y1="18.5" x2="25" y2="18.5" stroke="#ff9cf8" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="7" y1="22" x2="21" y2="22" stroke="#7dd3fc" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

// Action icons matching mockups
export const DrumstickIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltMeat" x1="10" y1="4" x2="26" y2="20">
        <stop offset="0%" stopColor="#fdba74" />
        <stop offset="100%" stopColor="#c2410c" />
      </linearGradient>
    </defs>
    <path d="M12.5 19.5l-5.2 5.2" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
    <circle cx="5.8" cy="23.5" r="2.2" fill="#f8fafc" />
    <circle cx="8.5" cy="26.2" r="2.2" fill="#f8fafc" />
    <ellipse cx="18.8" cy="13.2" rx="8.6" ry="6.8" transform="rotate(-40 18.8 13.2)" fill="url(#ltMeat)" stroke="#fed7aa" strokeWidth="1.2" />
    <ellipse cx="17" cy="10" rx="2.6" ry="1.3" transform="rotate(-35 17 10)" fill="#fff" opacity="0.4" />
  </svg>
);

export const GamepadIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltPad" x1="4" y1="10" x2="28" y2="24">
        <stop offset="0%" stopColor="#c084fc" />
        <stop offset="100%" stopColor="#6366f1" />
      </linearGradient>
    </defs>
    <path d="M9 11h14c3.5 0 5.8 3.2 5.2 7.5-.4 2.8-1.5 5.5-3.4 5.5-1.5 0-2.6-2-4-2H11.2c-1.4 0-2.5 2-4 2-1.9 0-3-2.7-3.4-5.5C3.2 14.2 5.5 11 9 11z" fill="url(#ltPad)" stroke="#f0abfc" strokeWidth="1.3" />
    <path d="M10.5 14v5M8 16.5h5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <circle cx="20.5" cy="15.2" r="1.4" fill="#67e8f9" />
    <circle cx="23.2" cy="17.8" r="1.4" fill="#f472b6" />
  </svg>
);

export const BathIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <path d="M5 17h22v2a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7v-2z" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.3" />
    <path d="M8 17v-6a3 3 0 0 1 6 0" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
    <circle cx="19" cy="11" r="2.2" fill="#bae6fd" stroke="#fff" strokeWidth="0.9" />
    <circle cx="23.5" cy="13.5" r="1.6" fill="#e879f9" opacity="0.7" stroke="#fff" strokeWidth="0.7" />
    <circle cx="15.5" cy="14" r="1.8" fill="#67e8f9" opacity="0.85" />
    <path d="M9 26l-1 2M23 26l1 2" stroke="#93c5fd" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const GiftIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltGift" x1="6" y1="10" x2="26" y2="27">
        <stop offset="0%" stopColor="#f472b6" />
        <stop offset="100%" stopColor="#9333ea" />
      </linearGradient>
    </defs>
    <rect x="6" y="13" width="20" height="14" rx="2.5" fill="url(#ltGift)" stroke="#fbcfe8" strokeWidth="1.2" />
    <rect x="4.5" y="10" width="23" height="4.5" rx="1.5" fill="#ec4899" stroke="#fde047" strokeWidth="1" />
    <rect x="14" y="10" width="4" height="17" fill="#fde047" />
    <path d="M16 10c-2.5-4.5-7-4-6-.5 1 2 4 .5 6 .5zM16 10c2.5-4.5 7-4 6-.5-1 2-4 .5-6 .5z" fill="#fde047" stroke="#f59e0b" strokeWidth="0.8" />
  </svg>
);

export const CheckBadgeIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <rect x="4" y="4" width="24" height="24" rx="7" fill="url(#ltCheckGrad)" stroke="#a5f3fc" strokeWidth="1.3" />
    <defs>
      <linearGradient id="ltCheckGrad" x1="4" y1="4" x2="28" y2="28">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#6366f1" />
      </linearGradient>
    </defs>
    <path d="M9.5 16.5l4.2 4.3 8.8-9.3" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChatBubbleIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <path d="M6 8.5A4.5 4.5 0 0 1 10.5 4h11A4.5 4.5 0 0 1 26 8.5v9A4.5 4.5 0 0 1 21.5 22H13l-5.5 4.5V22A4.5 4.5 0 0 1 6 17.5v-9z" fill="#f3e8ff" stroke="#d8b4fe" strokeWidth="1.3" strokeLinejoin="round" />
    <circle cx="11.5" cy="13" r="1.7" fill="#7e22ce" />
    <circle cx="16" cy="13" r="1.7" fill="#a855f7" />
    <circle cx="20.5" cy="13" r="1.7" fill="#ec4899" />
  </svg>
);

// Stat icons (8)
export const CutleryIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M7 3v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V3M9 3v18M17 3c2 2 2 6 0 8v10" stroke="#ffb54d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SmileIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <circle cx="12" cy="12" r="9" fill="#fde047" stroke="#f59e0b" strokeWidth="1.2" />
    <circle cx="9" cy="10" r="1.3" fill="#422006" />
    <circle cx="15" cy="10" r="1.3" fill="#422006" />
    <path d="M8.5 14.2c1 1.7 2.2 2.4 3.5 2.4s2.5-.7 3.5-2.4" stroke="#422006" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const BoltIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M13.5 2L5 13h6l-1.5 9L19 10h-6l.5-8z" fill="#facc15" stroke="#fef08a" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
);

export const DropIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M12 3s6.5 7 6.5 11.8a6.5 6.5 0 1 1-13 0C5.5 10 12 3 12 3z" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.2" />
    <path d="M9.5 14.5a2.5 2.5 0 0 0 2 2.8" stroke="#e0f2fe" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const BrainIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M9.5 4a3 3 0 0 0-3 2.5A3 3 0 0 0 4 9.5a3 3 0 0 0 1.2 2.4A3.2 3.2 0 0 0 6.5 17a3 3 0 0 0 3 2.5h1.5V4H9.5zm5 0H13v15.5h1.5a3 3 0 0 0 3-2.5 3.2 3.2 0 0 0 1.3-5.1A3 3 0 0 0 20 9.5a3 3 0 0 0-2.5-3A3 3 0 0 0 14.5 4z" fill="#f9a8d4" stroke="#f472b6" strokeWidth="1.1" />
  </svg>
);

export const UsersIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <circle cx="9" cy="8.5" r="3.2" fill="#60a5fa" />
    <path d="M3.5 19c.4-3.4 2.6-5.5 5.5-5.5s5.1 2.1 5.5 5.5" fill="#3b82f6" />
    <circle cx="16.2" cy="9.5" r="2.6" fill="#93c5fd" />
    <path d="M14.5 19c.4-2.5 1.8-4.2 3.9-4.2 1.6 0 2.6.9 3.1 4.2" fill="#60a5fa" />
  </svg>
);

// Shop goods icons
export const BowlIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <ellipse cx="20" cy="18" rx="13" ry="6" fill="#92400e" />
    <circle cx="15" cy="16" r="2.3" fill="#d97706" />
    <circle cx="20" cy="14.5" r="2.4" fill="#f59e0b" />
    <circle cx="24.5" cy="16.2" r="2.2" fill="#b45309" />
    <circle cx="18" cy="18.2" r="2.1" fill="#f59e0b" />
    <circle cx="22.5" cy="18.5" r="2.1" fill="#d97706" />
    <path d="M7 18l2.5 12c.4 2 2.4 3 10.5 3s10.1-1 10.5-3L33 18c-3 3-7.5 4.2-13 4.2S10 21 7 18z" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.4" />
    <circle cx="20" cy="27.5" r="1.8" fill="#fef08a" />
    <circle cx="17.8" cy="25.6" r="0.9" fill="#fef08a" />
    <circle cx="20" cy="24.8" r="0.9" fill="#fef08a" />
    <circle cx="22.2" cy="25.6" r="0.9" fill="#fef08a" />
  </svg>
);

export const FishIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltFish" x1="8" y1="12" x2="32" y2="28">
        <stop offset="0%" stopColor="#7dd3fc" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <path d="M29 20l8-6v12l-8-6z" fill="#60a5fa" stroke="#bae6fd" strokeWidth="1.2" strokeLinejoin="round" />
    <ellipse cx="18" cy="20" rx="12" ry="7.5" fill="url(#ltFish)" stroke="#bae6fd" strokeWidth="1.3" />
    <path d="M16 12.8l3.5-4 2 4.3" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1" />
    <circle cx="11.5" cy="18.5" r="2" fill="#fff" />
    <circle cx="11.1" cy="18.5" r="1" fill="#0f172a" />
    <path d="M18 17c1.6 2 1.6 4 0 6M22 17c1.6 2 1.6 4 0 6" stroke="#e0f2fe" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
  </svg>
);

export const SushiIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <rect x="7" y="19" width="26" height="11" rx="5.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
    <path d="M6 21c1.5-8 8-10 14-10s12.5 2 14 10c-4 2-24 2-28 0z" fill="#fb7185" stroke="#fecdd3" strokeWidth="1.3" />
    <path d="M12 13.5l5 7M19 12l5 8.5M26 13.5l3.5 6" stroke="#fff1f2" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    <rect x="16" y="11" width="8" height="19" rx="1" fill="#1e293b" opacity="0.85" />
  </svg>
);

export const MilkIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M13 12l4-5h6l4 5v20a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 13 32V12z" fill="#f8fafc" stroke="#93c5fd" strokeWidth="1.4" strokeLinejoin="round" />
    <path d="M13 12h14L23 7h-6l-4 5z" fill="#bfdbfe" stroke="#60a5fa" strokeWidth="1.1" />
    <rect x="13" y="19" width="14" height="9" fill="#60a5fa" />
    <path d="M16 23.5h8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const BerriesIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M20 12c-3-4-8-3-9 1 3 1 6 0 9-1zm0 0c3-4 8-3 9 1-3 1-6 0-9-1z" fill="#34d399" stroke="#a7f3d0" strokeWidth="1" />
    <circle cx="14" cy="23" r="6" fill="#4f46e5" stroke="#a5b4fc" strokeWidth="1.2" />
    <circle cx="25" cy="24" r="6" fill="#6366f1" stroke="#c7d2fe" strokeWidth="1.2" />
    <circle cx="20" cy="18" r="5.5" fill="#7c3aed" stroke="#ddd6fe" strokeWidth="1.2" />
    <circle cx="12.5" cy="21" r="1.4" fill="#fff" opacity="0.6" />
    <circle cx="18.5" cy="16" r="1.3" fill="#fff" opacity="0.6" />
    <circle cx="23.5" cy="22" r="1.4" fill="#fff" opacity="0.6" />
  </svg>
);

export const PremiumCanIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <ellipse cx="20" cy="11" rx="11" ry="4" fill="#d8b4fe" stroke="#f5d0fe" strokeWidth="1.2" />
    <path d="M9 11v18c0 2.2 4.9 4 11 4s11-1.8 11-4V11c0 2.2-4.9 4-11 4s-11-1.8-11-4z" fill="#7e22ce" stroke="#e879f9" strokeWidth="1.2" />
    <path d="M15 21l2.2 2.2 2.8-3.8 2.8 3.8 2.2-2.2-.8 5h-8.4l-.8-5z" fill="#fde047" />
  </svg>
);

export const TeddyIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <circle cx="13" cy="11" r="4" fill="#b45309" stroke="#fcd34d" strokeWidth="1.1" />
    <circle cx="27" cy="11" r="4" fill="#b45309" stroke="#fcd34d" strokeWidth="1.1" />
    <circle cx="20" cy="27" r="8" fill="#d97706" stroke="#fde68a" strokeWidth="1.1" />
    <ellipse cx="20" cy="27.5" rx="4.5" ry="5" fill="#fde68a" />
    <circle cx="20" cy="16" r="7.5" fill="#d97706" stroke="#fde68a" strokeWidth="1.2" />
    <ellipse cx="20" cy="18.2" rx="3.4" ry="2.5" fill="#fde68a" />
    <circle cx="17.2" cy="14.5" r="1.1" fill="#1e1b4b" />
    <circle cx="22.8" cy="14.5" r="1.1" fill="#1e1b4b" />
    <circle cx="20" cy="17.5" r="1.1" fill="#451a03" />
    <circle cx="11" cy="24" r="3" fill="#b45309" />
    <circle cx="29" cy="24" r="3" fill="#b45309" />
  </svg>
);

export const YoyoIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M22 6c6 0 10 4 10 10" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="3 2" />
    <circle cx="19" cy="22" r="10.5" fill="#ec4899" stroke="#f9a8d4" strokeWidth="1.6" />
    <circle cx="19" cy="22" r="6.5" fill="#581c87" stroke="#67e8f9" strokeWidth="1.6" />
    <circle cx="19" cy="22" r="2.2" fill="#fde047" />
  </svg>
);

export const ShampooIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <rect x="16" y="7" width="8" height="4" rx="1.2" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.1" />
    <path d="M13 13a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3l2 5v14a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V18l2-5z" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.3" />
    <rect x="14" y="19" width="12" height="9" rx="2" fill="#e0f2fe" />
    <path d="M20 21s2.5 2.4 2.5 4a2.5 2.5 0 0 1-5 0c0-1.6 2.5-4 2.5-4z" fill="#0ea5e9" />
  </svg>
);

export const BedIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <rect x="5" y="21" width="30" height="10" rx="3" fill="#4c1d95" stroke="#c084fc" strokeWidth="1.3" />
    <rect x="7" y="15" width="9" height="7" rx="3" fill="#f0abfc" stroke="#fff" strokeWidth="1" />
    <rect x="14" y="17" width="20" height="8" rx="3" fill="#818cf8" stroke="#c7d2fe" strokeWidth="1.2" />
    <path d="M7 31v3M33 31v3" stroke="#67e8f9" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="30" cy="11" r="2.2" fill="#fde047" />
  </svg>
);

export const BowIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M18 19L7 12c-2.5 4-2.5 10 0 14l11-7z" fill="#f472b6" stroke="#fbcfe8" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M22 19l11-7c2.5 4 2.5 10 0 14l-11-7z" fill="#f472b6" stroke="#fbcfe8" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M18 22l-4 11 5-2 1-9M22 22l4 11-5-2-1-9" fill="#db2777" />
    <circle cx="20" cy="19" r="3.6" fill="#fbcfe8" stroke="#fff" strokeWidth="1.1" />
  </svg>
);

export const HeadphonesIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M9 22v-3a11 11 0 1 1 22 0v3" stroke="#67e8f9" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="6" y="19" width="7" height="12" rx="3.5" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.3" />
    <rect x="27" y="19" width="7" height="12" rx="3.5" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.3" />
    <circle cx="9.5" cy="25" r="1.5" fill="#67e8f9" />
    <circle cx="30.5" cy="25" r="1.5" fill="#67e8f9" />
  </svg>
);

export const CollarIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <ellipse cx="20" cy="16" rx="12" ry="5.5" stroke="#ec4899" strokeWidth="4.5" fill="none" />
    <ellipse cx="20" cy="16" rx="12" ry="5.5" stroke="#f9a8d4" strokeWidth="1.2" fill="none" />
    <circle cx="20" cy="25" r="5" fill="#a855f7" stroke="#67e8f9" strokeWidth="1.4" />
    <path d="M20 22l.9 1.9 2.1.3-1.5 1.5.4 2.1L20 26.8l-1.9 1 .4-2.1-1.5-1.5 2.1-.3L20 22z" fill="#fef08a" />
  </svg>
);

export const GlassesIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M7 20c0-3 3-5 6-5 2.8 0 4.5 2 5 4.2h4c.5-2.2 2.2-4.2 5-4.2 3 0 6 2 6 5 0 4-3 7-7 7-3.5 0-5.4-2.3-6-5h-.1c-.6 2.7-2.5 5-6 5-4 0-7-3-7-7z" fill="#22d3ee" fillOpacity="0.45" stroke="#f472b6" strokeWidth="2.2" />
    <path d="M10.5 19l2-1.5M24.5 19l2-1.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
  </svg>
);

export const BeanieIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M11 16l-2-7 7 4M29 16l2-7-7 4" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.3" strokeLinejoin="round" />
    <path d="M8 25c0-7.2 5.4-12 12-12s12 4.8 12 12H8z" fill="#7c3aed" stroke="#c084fc" strokeWidth="1.4" />
    <rect x="6.5" y="23.5" width="27" height="6" rx="3" fill="#ec4899" stroke="#fbcfe8" strokeWidth="1.2" />
  </svg>
);

export const CrownIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltCrown" x1="6" y1="10" x2="34" y2="30">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
    <path d="M6 15l7 7 7-11 7 11 7-7-3 15H9L6 15z" fill="url(#ltCrown)" stroke="#fff7c2" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="20" cy="24" r="2.2" fill="#ec4899" />
    <circle cx="13" cy="25" r="1.6" fill="#38bdf8" />
    <circle cx="27" cy="25" r="1.6" fill="#38bdf8" />
  </svg>
);

export const HaloIcon: React.FC<IconProps> = ({ className = '', size = 34 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <ellipse cx="20" cy="20" rx="13" ry="5.5" stroke="#fef08a" strokeWidth="3.5" />
    <ellipse cx="20" cy="20" rx="13" ry="5.5" stroke="#ffffff" strokeWidth="1" opacity="0.8" />
    <circle cx="20" cy="14" r="1.5" fill="#fff" />
  </svg>
);

// Misc UI icons
export const EggIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltEgg" x1="10" y1="5" x2="30" y2="35">
        <stop offset="0%" stopColor="#faf5ff" />
        <stop offset="60%" stopColor="#d8b4fe" />
        <stop offset="100%" stopColor="#7c3aed" />
      </linearGradient>
    </defs>
    <path d="M20 5c6.8 0 12 9.5 12 18.2C32 30.8 26.8 35 20 35S8 30.8 8 23.2C8 14.5 13.2 5 20 5z" fill="url(#ltEgg)" stroke="#f5d0fe" strokeWidth="1.5" />
    <path d="M12 22l4 2 4-3 4 3 4-2" stroke="#67e8f9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="16" cy="14" r="2" fill="#f0abfc" opacity="0.8" />
    <circle cx="25" cy="17" r="1.5" fill="#9bf6ff" opacity="0.8" />
  </svg>
);

export const TrophyIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg viewBox="0 0 40 40" style={s(size)} className={className} fill="none">
    <path d="M12 9h16v9a8 8 0 0 1-16 0V9z" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.4" />
    <path d="M12 12H7v3a4 4 0 0 0 5 3.8M28 12h5v3a4 4 0 0 1-5 3.8" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="17" y="25" width="6" height="6" fill="#d97706" />
    <rect x="12" y="31" width="16" height="4" rx="1.5" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.2" />
  </svg>
);

export const MedalIcon: React.FC<IconProps> = ({ className = '', size = 20 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <path d="M9 3l5 9 5-9" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="14" cy="18" r="6.5" fill="#fbbf24" stroke="#fef08a" strokeWidth="1.2" />
    <path d="M14 14.5l1 2.2 2.4.3-1.7 1.6.4 2.4-2.1-1.2-2.1 1.2.4-2.4-1.7-1.6 2.4-.3 1-2.2z" fill="#fff7c2" />
  </svg>
);

export const LockIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="#3b2667" stroke="#a78bfa" strokeWidth="1.5" />
    <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="12" cy="15.5" r="1.4" fill="#e879f9" />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <circle cx="12" cy="12" r="9" fill="#10b981" stroke="#6ee7b7" strokeWidth="1.3" />
    <path d="M8 12.2l2.6 2.8L16.2 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const EmptyCircleIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="#8b5cf6" strokeWidth="1.8" fill="#170f2b" />
  </svg>
);

export const MusicNoteIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M10 18V6l9-2v12" stroke="#f0abfc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7.5" cy="18" r="2.6" fill="#67e8f9" />
    <circle cx="16.5" cy="16" r="2.6" fill="#f472b6" />
  </svg>
);

export const MusicOffIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M10 18V6l9-2v10" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="7.5" cy="18" r="2.5" fill="#64748b" />
    <line x1="4" y1="4" x2="20" y2="20" stroke="#f472b6" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const GeminiSparkIcon: React.FC<IconProps> = ({ className = '', size = 24 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <defs>
      <linearGradient id="ltGemSpark" x1="2" y1="2" x2="30" y2="30">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="45%" stopColor="#818cf8" />
        <stop offset="100%" stopColor="#e879f9" />
      </linearGradient>
    </defs>
    <path d="M16 2c1.4 7.5 6.5 12.6 14 14-7.5 1.4-12.6 6.5-14 14-1.4-7.5-6.5-12.6-14-14 7.5-1.4 12.6-6.5 14-14z" fill="url(#ltGemSpark)" />
  </svg>
);

export const SendIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M3.5 11.5L20 4l-4.5 16-4.2-6-7.8-2.5z" fill="#fff" stroke="#f0abfc" strokeWidth="1.2" strokeLinejoin="round" />
  </svg>
);

export const SaveIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M5 4h11l3 3v13H5V4z" fill="#4c1d95" stroke="#c084fc" strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="8" y="4" width="7" height="5" fill="#e9d5ff" />
    <rect x="8" y="13" width="8" height="6" rx="1" fill="#67e8f9" />
  </svg>
);

export const ResetIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M4 12a8 8 0 1 1 2.4 5.7M4 12V7m0 5h5" stroke="#f9a8d4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CloseIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M6 6l12 12M18 6L6 18" stroke="#f5d0fe" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const ButterflyIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <ellipse cx="10" cy="12" rx="6" ry="5.5" fill="#38bdf8" stroke="#bae6fd" strokeWidth="1.1" />
    <ellipse cx="22" cy="12" rx="6" ry="5.5" fill="#a855f7" stroke="#f0abfc" strokeWidth="1.1" />
    <ellipse cx="11" cy="20" rx="4.5" ry="4" fill="#67e8f9" />
    <ellipse cx="21" cy="20" rx="4.5" ry="4" fill="#f472b6" />
    <rect x="15" y="9" width="2" height="15" rx="1" fill="#1e1b4b" />
  </svg>
);

export const StrawberryIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <path d="M16 9c-4-4-8-2-9 1 3 1 6 1 9-1zm0 0c4-4 8-2 9 1-3 1-6 1-9-1z" fill="#34d399" />
    <path d="M8 14c0-3 3.5-5 8-5s8 2 8 5c0 7-4.5 13-8 14-3.5-1-8-7-8-14z" fill="#f43f5e" stroke="#fda4af" strokeWidth="1.2" />
    <circle cx="13" cy="16" r="1" fill="#fef08a" />
    <circle cx="19" cy="16" r="1" fill="#fef08a" />
    <circle cx="16" cy="20" r="1" fill="#fef08a" />
    <circle cx="13" cy="22" r="0.9" fill="#fef08a" />
    <circle cx="19" cy="22" r="0.9" fill="#fef08a" />
  </svg>
);

export const QuestionTileIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg viewBox="0 0 28 28" style={s(size)} className={className} fill="none">
    <path d="M10.5 10.2a3.6 3.6 0 1 1 6.1 2.6c-1.4 1.1-2.6 1.8-2.6 3.7" stroke="#c084fc" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="14" cy="20.5" r="1.7" fill="#67e8f9" />
  </svg>
);

export const RhythmOrbIcon: React.FC<IconProps & { color: 'purple' | 'blue' | 'pink' | 'green' }> = ({ color, size = 32 }) => {
  const palette = {
    purple: ['#d8b4fe', '#9333ea', '#581c87'],
    blue: ['#7dd3fc', '#2563eb', '#1e3a8a'],
    pink: ['#fbcfe8', '#ec4899', '#831843'],
    green: ['#a7f3d0', '#10b981', '#064e3b'],
  }[color];
  return (
    <svg viewBox="0 0 36 36" style={s(size)} fill="none">
      <circle cx="18" cy="18" r="13" fill={palette[1]} stroke={palette[0]} strokeWidth="2.2" />
      <circle cx="18" cy="18" r="8" fill={palette[2]} opacity="0.55" />
      <ellipse cx="14" cy="12" rx="4" ry="2.2" transform="rotate(-25 14 12)" fill="#fff" opacity="0.6" />
    </svg>
  );
};

export const FishingRodIcon: React.FC<IconProps> = ({ className = '', size = 28 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <path d="M5 26L21 6c2 2 3.5 5 4 9" stroke="#c084fc" strokeWidth="2.4" strokeLinecap="round" />
    <line x1="25" y1="15" x2="25" y2="24" stroke="#67e8f9" strokeWidth="1.4" strokeDasharray="2 2" />
    <circle cx="25" cy="25" r="3" fill="#f472b6" stroke="#fff" strokeWidth="1" />
  </svg>
);

export const CactusIcon: React.FC<IconProps> = ({ className = '', size = 36 }) => (
  <svg viewBox="0 0 36 36" style={s(size)} className={className} fill="none">
    <rect x="14" y="6" width="8" height="25" rx="4" fill="#10b981" stroke="#6ee7b7" strokeWidth="1.2" />
    <path d="M14 18h-3a3 3 0 0 1-3-3v-3" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
    <path d="M22 15h3a3 3 0 0 0 3-3V9" stroke="#10b981" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

export const CatFriendIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <path d="M7 14L6 5l7 5h6l7-5-1 9c1 6-2 12-9 12S6 20 7 14z" fill="#fbcfe8" stroke="#f472b6" strokeWidth="1.3" strokeLinejoin="round" />
    <circle cx="12.5" cy="16" r="1.6" fill="#581c87" />
    <circle cx="19.5" cy="16" r="1.6" fill="#581c87" />
    <path d="M14.5 19.5l1.5 1.2 1.5-1.2" stroke="#db2777" strokeWidth="1.3" strokeLinecap="round" />
  </svg>
);

export const PandaFriendIcon: React.FC<IconProps> = ({ className = '', size = 26 }) => (
  <svg viewBox="0 0 32 32" style={s(size)} className={className} fill="none">
    <circle cx="9.5" cy="9.5" r="3.5" fill="#1e1b4b" />
    <circle cx="22.5" cy="9.5" r="3.5" fill="#1e1b4b" />
    <circle cx="16" cy="17.5" r="9.5" fill="#f8fafc" stroke="#c084fc" strokeWidth="1.2" />
    <ellipse cx="12.5" cy="16.5" rx="2.6" ry="2.2" transform="rotate(-12 12.5 16.5)" fill="#1e1b4b" />
    <ellipse cx="19.5" cy="16.5" rx="2.6" ry="2.2" transform="rotate(12 19.5 16.5)" fill="#1e1b4b" />
    <circle cx="12.7" cy="16.2" r="0.9" fill="#fff" />
    <circle cx="19.3" cy="16.2" r="0.9" fill="#fff" />
    <ellipse cx="16" cy="20.2" rx="1.6" ry="1.1" fill="#1e1b4b" />
  </svg>
);

export const FlameIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M12 2s6 5.2 6 11a6 6 0 1 1-12 0c0-2.5 1.3-4.6 2.5-6 0 2 1.2 3 2.2 3C12 8 12 2 12 2z" fill="#fb923c" stroke="#fef08a" strokeWidth="1" />
    <path d="M12 11s2.6 2.2 2.6 4.7a2.6 2.6 0 1 1-5.2 0c0-1.5 1.1-2.8 2.6-4.7z" fill="#fef08a" />
  </svg>
);

export const SnowflakeIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="#7dd3fc" strokeWidth="2" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.2" fill="#e0f2fe" />
  </svg>
);

export const BlossomIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    {[0, 72, 144, 216, 288].map(deg => (
      <ellipse key={deg} cx="12" cy="6.8" rx="3.2" ry="4.4" fill="#f9a8d4" transform={`rotate(${deg} 12 12)`} />
    ))}
    <circle cx="12" cy="12" r="2.6" fill="#fef08a" />
  </svg>
);

export const HomeRoomIcon: React.FC<IconProps> = ({ className = '', size = 16 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M3 11.5L12 4l9 7.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8.5z" fill="#4c1d95" stroke="#c084fc" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="9.5" y="14" width="5" height="7" rx="1" fill="#67e8f9" />
  </svg>
);

export const BookIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5z" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="1.3" />
    <path d="M6 19h13v2H6a2 2 0 0 1 0-4" stroke="#c084fc" strokeWidth="1.3" />
    <line x1="9" y1="8" x2="15" y2="8" stroke="#67e8f9" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const SettingsGearIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <circle cx="12" cy="12" r="3.5" fill="#67e8f9" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" stroke="#c084fc" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="12" cy="12" r="6.2" stroke="#e879f9" strokeWidth="1.5" />
  </svg>
);

export const CartIcon: React.FC<IconProps> = ({ className = '', size = 18 }) => (
  <svg viewBox="0 0 24 24" style={s(size)} className={className} fill="none">
    <path d="M3 5h2.5l2.2 10h10.2l2-7H7" stroke="#f0abfc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="9.5" cy="19" r="1.6" fill="#67e8f9" />
    <circle cx="16.5" cy="19" r="1.6" fill="#67e8f9" />
  </svg>
);

// Arcade banners matching the mockup "Мини-игры (иконки и баннеры)"
export const ArcadeBanner: React.FC<{ mode: 'coin' | 'jump' | 'puzzle' | 'rhythm' | 'fishing' }> = ({ mode }) => {
  if (mode === 'coin') {
    return (
      <svg viewBox="0 0 180 76" className="w-full h-[68px] rounded-[10px] mb-2">
        <defs>
          <linearGradient id="bgCoin" x1="0" y1="0" x2="0" y2="76">
            <stop offset="0%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="180" height="76" fill="url(#bgCoin)" />
        <rect y="60" width="180" height="16" fill="#10b981" opacity="0.65" />
        <rect y="60" width="180" height="4" fill="#6ee7b7" />
        <circle cx="90" cy="34" r="18" fill="#fbbf24" stroke="#fef08a" strokeWidth="2.5" />
        <circle cx="90" cy="34" r="12" fill="#f59e0b" />
        <path d="M90 25l2.4 5.2 5.7.8-4.2 3.9 1 5.6L90 37.8l-4.9 2.7 1-5.6-4.2-3.9 5.7-.8L90 25z" fill="#fff7c2" />
        <circle cx="38" cy="22" r="7" fill="#fbbf24" opacity="0.85" />
        <circle cx="144" cy="28" r="8" fill="#fde047" opacity="0.85" />
        <circle cx="58" cy="48" r="5" fill="#fef08a" opacity="0.7" />
        <circle cx="126" cy="48" r="4" fill="#67e8f9" />
      </svg>
    );
  }
  if (mode === 'jump') {
    return (
      <svg viewBox="0 0 180 76" className="w-full h-[68px] rounded-[10px] mb-2">
        <defs>
          <linearGradient id="bgJump" x1="0" y1="0" x2="0" y2="76">
            <stop offset="0%" stopColor="#2e1065" />
            <stop offset="100%" stopColor="#0f172a" />
          </linearGradient>
        </defs>
        <rect width="180" height="76" fill="url(#bgJump)" />
        <rect x="0" y="58" width="68" height="18" fill="#10b981" opacity="0.7" />
        <rect x="0" y="58" width="68" height="4" fill="#6ee7b7" />
        <rect x="108" y="48" width="72" height="28" fill="#10b981" opacity="0.7" />
        <rect x="108" y="48" width="72" height="4" fill="#6ee7b7" />
        <path d="M52 46 Q88 8 124 38" stroke="#f0abfc" strokeWidth="2.5" strokeDasharray="4 4" fill="none" />
        <circle cx="88" cy="22" r="7" fill="#f5d0fe" />
        <circle cx="142" cy="36" r="6" fill="#fde047" />
        <circle cx="30" cy="18" r="2" fill="#67e8f9" />
        <circle cx="158" cy="14" r="2.2" fill="#f472b6" />
      </svg>
    );
  }
  if (mode === 'puzzle') {
    return (
      <svg viewBox="0 0 180 76" className="w-full h-[68px] rounded-[10px] mb-2">
        <rect width="180" height="76" fill="#1b1140" />
        <rect x="64" y="12" width="26" height="26" rx="4" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1.5" />
        <rect x="92" y="12" width="26" height="26" rx="4" fill="#ec4899" stroke="#fce7f3" strokeWidth="1.5" />
        <rect x="64" y="40" width="26" height="26" rx="4" fill="#a855f7" stroke="#f3e8ff" strokeWidth="1.5" />
        <rect x="92" y="40" width="26" height="26" rx="4" fill="#fbbf24" stroke="#fef9c3" strokeWidth="1.5" />
        <circle cx="32" cy="30" r="3" fill="#67e8f9" />
        <circle cx="148" cy="46" r="3" fill="#f472b6" />
        <circle cx="140" cy="20" r="2" fill="#fde047" />
      </svg>
    );
  }
  if (mode === 'rhythm') {
    return (
      <svg viewBox="0 0 180 76" className="w-full h-[68px] rounded-[10px] mb-2">
        <rect width="180" height="76" fill="#140c36" />
        {[12, 30, 48, 66, 84, 102, 120, 138, 156].map((x, idx) => {
          const bh = [18, 32, 24, 46, 28, 38, 22, 42, 18][idx];
          return <rect key={x} x={x} y={76 - bh} width="12" height={bh} rx="2" fill={idx % 2 ? '#6366f1' : '#38bdf8'} opacity="0.55" />;
        })}
        <path d="M84 44V16l22-5v28" stroke="#f472b6" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="77" cy="45" r="7" fill="#f472b6" />
        <circle cx="99" cy="40" r="7" fill="#67e8f9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 76" className="w-full h-[68px] rounded-[10px] mb-2">
      <defs>
        <linearGradient id="bgFish" x1="0" y1="0" x2="0" y2="76">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="60%" stopColor="#312e81" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <rect width="180" height="76" fill="url(#bgFish)" />
      <circle cx="136" cy="24" r="13" fill="#fef9c3" />
      <circle cx="141" cy="20" r="11" fill="#231d5b" />
      <path d="M0 54 Q45 44 90 54 T180 54 V76 H0 Z" fill="#0ea5e9" opacity="0.65" />
      <path d="M40 52 L68 18" stroke="#e879f9" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="68" y1="18" x2="68" y2="54" stroke="#bae6fd" strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="68" cy="54" r="4.5" fill="#f472b6" stroke="#fff" strokeWidth="1" />
    </svg>
  );
};

// Small room location preview SVG thumbnails
export const RoomPreviewSvg: React.FC<{ room: 'cyber' | 'sakura' | 'studio' | 'balcony' }> = ({ room }) => {
  if (room === 'sakura') {
    return (
      <svg viewBox="0 0 120 68" className="w-full h-[54px] rounded-[8px]">
        <rect width="120" height="68" fill="#1b1140" />
        <rect y="48" width="120" height="20" fill="#312e81" />
        <rect x="44" y="24" width="32" height="4" fill="#db2777" />
        <rect x="48" y="28" width="4" height="22" fill="#be185d" />
        <rect x="68" y="28" width="4" height="22" fill="#be185d" />
        <circle cx="24" cy="20" r="18" fill="#f472b6" opacity="0.85" />
        <circle cx="96" cy="22" r="14" fill="#e879f9" opacity="0.5" />
        <circle cx="76" cy="14" r="7" fill="#fef08a" />
      </svg>
    );
  }
  if (room === 'studio') {
    return (
      <svg viewBox="0 0 120 68" className="w-full h-[54px] rounded-[8px]">
        <rect width="120" height="68" fill="#0f0a2b" />
        <rect y="46" width="120" height="22" fill="#1e1b4b" />
        <rect x="26" y="18" width="30" height="20" rx="2" fill="#38bdf8" opacity="0.6" stroke="#7dd3fc" strokeWidth="1.5" />
        <rect x="62" y="18" width="30" height="20" rx="2" fill="#a855f7" opacity="0.6" stroke="#e879f9" strokeWidth="1.5" />
        <rect x="18" y="40" width="84" height="6" fill="#4c1d95" />
        <line x1="0" y1="56" x2="120" y2="56" stroke="#67e8f9" strokeWidth="1" opacity="0.5" />
      </svg>
    );
  }
  if (room === 'balcony') {
    return (
      <svg viewBox="0 0 120 68" className="w-full h-[54px] rounded-[8px]">
        <rect width="120" height="68" fill="#0a1234" />
        <circle cx="92" cy="18" r="10" fill="#e0f2fe" />
        <rect x="14" y="28" width="12" height="32" fill="#1e1b4b" />
        <rect x="30" y="22" width="14" height="38" fill="#172554" />
        <rect x="52" y="32" width="16" height="28" fill="#1e1b4b" />
        <line x1="0" y1="48" x2="120" y2="48" stroke="#67e8f9" strokeWidth="2" />
        {[12, 28, 44, 60, 76, 92, 108].map(x => (
          <line key={x} x1={x} y1="48" x2={x} y2="68" stroke="#475569" strokeWidth="2" />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 68" className="w-full h-[54px] rounded-[8px]">
      <rect width="120" height="68" fill="#17103b" />
      <rect x="66" y="8" width="40" height="34" fill="#0c102b" stroke="#a855f7" strokeWidth="1.5" />
      <circle cx="94" cy="18" r="5" fill="#d9e8ff" />
      <rect y="48" width="120" height="20" fill="#0f0a24" />
      <ellipse cx="60" cy="57" rx="34" ry="6" stroke="#67e8f9" strokeWidth="2" fill="none" />
      <circle cx="28" cy="22" r="7" stroke="#f472b6" strokeWidth="1.6" fill="none" />
    </svg>
  );
};

// Render helper for shop good IDs
export const renderGoodIcon = (id: string, size = 34) => {
  switch (id) {
    case 'dryfood': return <BowlIcon size={size} />;
    case 'fish': return <FishIcon size={size} />;
    case 'sushi': return <SushiIcon size={size} />;
    case 'milk': return <MilkIcon size={size} />;
    case 'berries': return <BerriesIcon size={size} />;
    case 'premium': return <PremiumCanIcon size={size} />;
    case 'teddy': return <TeddyIcon size={size} />;
    case 'yoyo': return <YoyoIcon size={size} />;
    case 'shampoo': return <ShampooIcon size={size} />;
    case 'bed': return <BedIcon size={size} />;
    case 'bow': return <BowIcon size={size} />;
    case 'headphones': return <HeadphonesIcon size={size} />;
    case 'collar': return <CollarIcon size={size} />;
    case 'glasses': return <GlassesIcon size={size} />;
    case 'beanie': return <BeanieIcon size={size} />;
    case 'crown': return <CrownIcon size={size} />;
    case 'halo': return <HaloIcon size={size} />;
    default: return <SparkleIcon size={size} />;
  }
};
