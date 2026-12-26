import React from 'react';

export const SKIN_FILTERS: Record<string, string> = {
  default: 'none',
  moon: 'hue-rotate(190deg) saturate(1.25) brightness(0.85)',
  rose: 'hue-rotate(285deg) saturate(1.65) brightness(1.05)',
  ice: 'hue-rotate(145deg) saturate(1.25) brightness(1.12)',
  violet: 'hue-rotate(35deg) saturate(1.4)',
  gold: 'sepia(0.75) saturate(1.85) hue-rotate(355deg)',
  cyber: 'grayscale(0.55) contrast(1.25) brightness(0.72) hue-rotate(260deg)',
  fire: 'sepia(0.85) saturate(2.2) hue-rotate(335deg)',
};

export interface LumiSpriteProps {
  frame?: number; // 0..15 in 4x4 sheet
  size?: number;
  skin?: string;
  className?: string;
  glow?: boolean;
}

/**
 * Renders any of the 16 transparent pixel-art poses from /assets/lumi-spritesheet-16.png
 * using CSS background positioning (4x4 grid, 256x256 per cell).
 */
export const LumiSprite: React.FC<LumiSpriteProps> = ({
  frame = 0,
  size = 64,
  skin = 'default',
  className = '',
  glow = true,
}) => {
  const safeFrame = ((frame % 16) + 16) % 16;
  const col = safeFrame % 4;
  const row = Math.floor(safeFrame / 4);
  const posX = col * (100 / 3);
  const posY = row * (100 / 3);

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        backgroundImage: 'url(/assets/lumi-spritesheet-16.png)',
        backgroundSize: '400% 400%',
        backgroundPosition: `${posX}% ${posY}%`,
        backgroundRepeat: 'no-repeat',
        imageRendering: 'pixelated',
        filter: `${SKIN_FILTERS[skin] || 'none'}${glow ? ' drop-shadow(0 0 8px rgba(189,120,255,0.65))' : ''}`,
      }}
      aria-label="Люми"
    />
  );
};
