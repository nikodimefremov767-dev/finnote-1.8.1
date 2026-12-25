import { IconArrowLeft, IconTelegram } from '@/components/Icons';

const SUPPORT_TG = 'https://t.me/Build_Public';

function OperatorArt() {
  return (
    <svg width="180" height="180" viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <circle cx="90" cy="90" r="78" fill="#1C1C1E" />
      <circle cx="90" cy="86" r="34" fill="#2C2C2E" />
      {/* headset band */}
      <path
        d="M62 84a28 28 0 0 1 56 0"
        stroke="#FFDD2D"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* ear cups */}
      <rect x="52" y="80" width="14" height="24" rx="7" fill="#FFDD2D" />
      <rect x="114" y="80" width="14" height="24" rx="7" fill="#FFDD2D" />
      {/* mic boom */}
      <path
        d="M58 100c0 14 10 24 24 26"
        stroke="#FFDD2D"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="84" cy="126" r="5" fill="#FFFFFF" />
      {/* face */}
      <circle cx="79" cy="88" r="3.2" fill="#FFFFFF" />
      <circle cx="101" cy="88" r="3.2" fill="#FFFFFF" />
      <path
        d="M80 100c3 3.5 7 5.5 10 5.5s7-2 10-5.5"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* shoulders */}
      <path
        d="M46 156c4-20 22-30 44-30s40 10 44 30Z"
        fill="#FFDD2D"
      />
      <path d="M78 132l12 10 12-10" fill="#1C1C1E" />
      {/* sparkles */}
      <path d="M146 44l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5Z" fill="#FFDD2D" />
      <path d="M32 58l2 4.5 4.5 2-4.5 2-2 4.5-2-4.5-4.5-2 4.5-2Z" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

export function SupportScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg">
      <header
        className="flex items-center gap-3 px-4 pb-2"
        style={{ paddingTop: 'calc(12px + var(--safe-top))' }}
      >
        <button
          type="button"
          onClick={onBack}
          className="press flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-sub"
          aria-label="Назад"
        >
          <IconArrowLeft width={19} height={19} />
        </button>
        <h1 className="text-[17px] font-semibold text-ink">Служба заботы 24/7</h1>
      </header>

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 pb-28 text-center">
        <OperatorArt />
        <h2 className="mt-6 text-[24px] font-bold leading-tight tracking-tight text-ink">
          Служба заботы — всегда на связи
        </h2>
        <p className="mt-3 max-w-[300px] text-[14px] leading-[1.5] text-sub">
          Ответим на вопросы по счетам, операциям и сделкам в любое время суток. Просто напишите нам в Telegram.
        </p>
        <a
          href={SUPPORT_TG}
          target="_blank"
          rel="noreferrer"
          className="press mt-8 flex w-full max-w-[320px] items-center justify-center gap-2 rounded-2xl bg-accent py-4 text-[16px] font-semibold text-accent-text"
        >
          <IconTelegram width={20} height={20} />
          Написать в Telegram
        </a>
        <p className="num mt-4 text-[12px] text-dim">t.me/Build_Public · онлайн круглосуточно</p>
      </div>
    </div>
  );
}
