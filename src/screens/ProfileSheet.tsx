import { useRef, useState } from 'react';
import { AVATARS, type AppSettings, type AvatarId } from '@/types';
import { Avatar, AvatarPreset } from '@/components/Avatar';
import { PrimaryButton, SecondaryButton, Sheet } from '@/components/ui';
import { IconCamera, IconCheck } from '@/components/Icons';

export function fileToSquareAvatar(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Не удалось открыть изображение'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = 200;
        canvas.height = 200;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Не удалось обработать изображение'));
          return;
        }
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, 200, 200);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function ProfileSheet({
  open,
  settings,
  onClose,
  onSave,
}: {
  open: boolean;
  settings: AppSettings;
  onClose: () => void;
  onSave: (patch: Partial<AppSettings>) => void;
}) {
  const [name, setName] = useState(settings.userName);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const letter = (name.trim()[0] || 'F').toUpperCase();
  const canSave = name.trim().length > 0;

  const pickAvatar = (id: AvatarId) => onSave({ avatar: { id } });

  const onPhoto = async (file: File | undefined) => {
    if (!file) return;
    try {
      const photo = await fileToSquareAvatar(file);
      onSave({ avatar: { id: 'photo', photo } });
      setError('');
    } catch {
      setError('Не удалось обработать фото, попробуйте другое');
      window.setTimeout(() => setError(''), 2500);
    }
  };

  return (
    <Sheet open={open} title="Профиль" onClose={onClose}>
      <div className="flex flex-col gap-5 pb-2">
        <div className="flex flex-col items-center gap-2 pt-1">
          <Avatar avatar={settings.avatar} name={name} size={72} />
          <p className="text-[13px] text-sub">Так вас видит приложение</p>
        </div>

        <label className="flex flex-col gap-2">
          <span className="text-[13px] font-medium text-sub">Имя</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="Ваше имя"
            className="h-12 w-full rounded-2xl border border-line bg-surface-alt px-4 text-[16px] text-ink outline-none focus:border-accent"
          />
        </label>

        <div className="flex flex-col gap-2">
          <span className="text-[13px] font-medium text-sub">Аватар</span>
          <div className="grid grid-cols-3 gap-2">
            {AVATARS.map((a) => {
              const active = settings.avatar.id === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => pickAvatar(a.id)}
                  className={`press flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 ${
                    active ? 'border-accent' : 'border-line'
                  }`}
                >
                  <span className="relative">
                    <AvatarPreset id={a.id} letter={letter} size={44} />
                    {active && (
                      <span
                        className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full"
                        style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
                      >
                        <IconCheck width={12} height={12} strokeWidth={3} />
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] text-sub">{a.label}</span>
                </button>
              );
            })}
          </div>
          <SecondaryButton onClick={() => fileRef.current?.click()}>
            <IconCamera width={18} height={18} />
            Загрузить своё фото
          </SecondaryButton>
          {error && <p className="text-[12px] text-accent">{error}</p>}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              void onPhoto(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>

        <PrimaryButton
          disabled={!canSave}
          onClick={() => {
            onSave({ userName: name.trim() });
            onClose();
          }}
        >
          Сохранить
        </PrimaryButton>
      </div>
    </Sheet>
  );
}
