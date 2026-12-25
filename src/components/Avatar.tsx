import type { AvatarId } from '@/types';

const YELLOW = '#FFDD2D';
const DARK = '#1C1C1E';
const GRAPHITE = '#2C2C2E';

function MonogramGlyph({ letter, size }: { letter: string; size: number }) {
  return (
    <text
      x="50%"
      y="54%"
      dominantBaseline="central"
      textAnchor="middle"
      fontSize={size}
      fontWeight={700}
      fill={YELLOW}
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      {letter}
    </text>
  );
}

function PresetGlyph({ id, letter }: { id: AvatarId; letter: string }) {
  switch (id) {
    case 'monogram':
      return <MonogramGlyph letter={letter} size={20} />;
    case 'investor':
      return (
        <g>
          {/* glyph area: 12..38 viewBox 50 */}
          <circle cx="25" cy="17" r="5.5" fill={YELLOW} />
          <path
            d="M15 38c0-6 4.5-10 10-10s10 4 10 10Z"
            fill={YELLOW}
          />
          <path d="M20 13.5 25 8l5 5.5" stroke={DARK} strokeWidth="2" strokeLinecap="round" fill="none" />
        </g>
      );
    case 'bull':
      return (
        <g fill={YELLOW}>
          <path d="M14 15c3-4 8-6 11-6s8 2 11 6c-1-5-4-8-6-9-3 1.5-7 1.5-10 0-2 1-5 4-6 9Z" opacity="0" />
          <path d="M12 14c2-2 5-3 7-3l-2 4c-2 0-4 0-5-1Zm26 0c-2-2-5-3-7-3l2 4c2 0 4 0 5-1Z" />
          <path d="M19 17h12l-1.5 9a4.5 4.5 0 0 1-9 0Z" />
          <path d="M22 30c1 2 2.5 3 3 3s2-1 3-3" stroke={DARK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="20" cy="20" r="1.1" fill={DARK} />
          <circle cx="30" cy="20" r="1.1" fill={DARK} />
          <path d="M19 12 16 6m15 6 3-6" stroke={YELLOW} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      );
    case 'candles':
      return (
        <g stroke={YELLOW} strokeWidth="2.6" strokeLinecap="round">
          <path d="M17 32V20" />
          <rect x="13.5" y="14" width="7" height="9" rx="1.4" fill={YELLOW} stroke="none" />
          <path d="M25 32V26" />
          <rect x="21.5" y="19" width="7" height="8" rx="1.4" fill={YELLOW} stroke="none" />
          <path d="M33 32V24" />
          <rect x="29.5" y="15" width="7" height="9" rx="1.4" fill={YELLOW} stroke="none" />
        </g>
      );
    case 'capital':
      return (
        <g>
          <path
            d="M17 20 14 24l11 9 11-9-3-4-3 2-5-4-5 4Z"
            fill={YELLOW}
          />
          <path
            d="m14 24 3-4 3 2 5-4 5 4 3-2 3 4-11 9Z"
            fill={YELLOW}
            opacity="0.55"
          />
          <path d="M20.5 20h9l-2 3h-5Z" fill={DARK} opacity="0.35" />
        </g>
      );
    case 'bolt':
      return (
        <path
          d="M27 10 17 26h7l-2 12 11-17h-7l3-11Z"
          fill={YELLOW}
        />
      );
  }
}

export function AvatarPreset({
  id,
  letter,
  size = 38,
}: {
  id: AvatarId;
  letter: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      role="img"
      aria-label="Аватар"
      style={{ display: 'block' }}
    >
      <rect width="50" height="50" rx={size} fill={GRAPHITE} />
      <PresetGlyph id={id} letter={letter} />
    </svg>
  );
}

export function Avatar({
  avatar,
  name,
  size = 38,
}: {
  avatar: { id: AvatarId | 'photo'; photo?: string };
  name: string;
  size?: number;
}) {
  if (avatar.id === 'photo' && avatar.photo) {
    return (
      <img
        src={avatar.photo}
        alt=""
        width={size}
        height={size}
        style={{ width: size, height: size, borderRadius: size / 2, objectFit: 'cover', display: 'block' }}
      />
    );
  }
  const letter = (name.trim()[0] || 'F').toUpperCase();
  return <AvatarPreset id={avatar.id === 'photo' ? 'monogram' : avatar.id} letter={letter} size={size} />;
}
