import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Camera,
  GraduationCap,
  ImagePlus,
  School,
  Trash2,
  UserRound,
  Users,
  ZoomIn,
} from 'lucide-react';

export type PlaceholderKind =
  | 'portrait'
  | 'classroom'
  | 'teaching'
  | 'students'
  | 'environment'
  | 'hero';

interface PhotoPlaceholderProps {
  storageKey: string;
  title: string;
  subtitle: string;
  kind: PlaceholderKind;
  aspectClass?: string;
  theme?: 'light' | 'maroon';
  className?: string;
  recommendedRatio?: string;
  onInspect?: (src: string, title: string, subtitle: string) => void;
}

const MAX_UPLOAD_BYTES = 3 * 1024 * 1024; // 3MB preview cap for localStorage safety

function renderKindIcon(kind: PlaceholderKind, colorClass: string) {
  switch (kind) {
    case 'portrait':
      return <UserRound className={`w-10 h-10 ${colorClass}`} strokeWidth={1.3} />;
    case 'classroom':
      return <School className={`w-10 h-10 ${colorClass}`} strokeWidth={1.3} />;
    case 'teaching':
    case 'hero':
      return <BookOpen className={`w-10 h-10 ${colorClass}`} strokeWidth={1.3} />;
    case 'students':
      return <Users className={`w-10 h-10 ${colorClass}`} strokeWidth={1.3} />;
    case 'environment':
      return <GraduationCap className={`w-10 h-10 ${colorClass}`} strokeWidth={1.3} />;
  }
}

export function PhotoPlaceholder({
  storageKey,
  title,
  subtitle,
  kind,
  aspectClass = 'aspect-[4/3]',
  theme = 'light',
  className = '',
  recommendedRatio = '4 : 3',
  onInspect,
}: PhotoPlaceholderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`sssc_photo_${storageKey}`);
      if (saved && saved.startsWith('data:image/')) {
        setPreviewUrl(saved);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
  }, [storageKey]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Please choose an image smaller than 3 MB for preview.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') {
        setPreviewUrl(result);
        try {
          window.localStorage.setItem(`sssc_photo_${storageKey}`, result);
        } catch {
          // Local quota full — still display in current session
        }
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleRemove = (event: React.MouseEvent) => {
    event.stopPropagation();
    setPreviewUrl(null);
    setUploadError(null);
    try {
      window.localStorage.removeItem(`sssc_photo_${storageKey}`);
    } catch {
      // Ignore storage errors
    }
  };

  const triggerUpload = (event: React.MouseEvent) => {
    event.stopPropagation();
    inputRef.current?.click();
  };

  const isMaroon = theme === 'maroon';

  return (
    <div
      className={`group relative overflow-hidden rounded-xl transition-transform duration-300 ${aspectClass} ${
        isMaroon
          ? 'bg-[#350910] border border-[#D9A73D]/45'
          : 'paper-frame-surface border border-[#B8860B]/30'
      } ${className}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label={`Upload photograph for ${title}`}
      />

      {previewUrl ? (
        <>
          <img
            src={previewUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2C070D]/85 via-[#2C070D]/40 to-transparent p-4 opacity-95">
            <p className="font-editorial text-base font-semibold text-[#FBF6EE]">
              {title}
            </p>
            <p className="text-xs text-[#EBD191]">{subtitle}</p>
          </div>
          <div className="absolute right-3 top-3 flex items-center gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-within:opacity-100">
            {onInspect && (
              <button
                type="button"
                onClick={() => onInspect(previewUrl, title, subtitle)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#2C070D]/85 text-[#FBF6EE] transition-colors hover:bg-[#C85A17]"
                aria-label={`Enlarge ${title}`}
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              onClick={triggerUpload}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#2C070D]/85 text-[#FBF6EE] transition-colors hover:bg-[#C85A17]"
              aria-label={`Replace ${title}`}
            >
              <Camera className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-[#2C070D]/85 text-[#FBF6EE] transition-colors hover:bg-red-800"
              aria-label={`Remove ${title}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </>
      ) : (
        <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
          {/* Traditional decorative corner brackets */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t ${
              isMaroon ? 'border-[#D9A73D]/60' : 'border-[#B8860B]/45'
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t ${
              isMaroon ? 'border-[#D9A73D]/60' : 'border-[#B8860B]/45'
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l ${
              isMaroon ? 'border-[#D9A73D]/60' : 'border-[#B8860B]/45'
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r ${
              isMaroon ? 'border-[#D9A73D]/60' : 'border-[#B8860B]/45'
            }`}
          />

          <div
            className={`mb-4 flex h-20 w-20 items-center justify-center rounded-full border transition-transform duration-300 group-hover:scale-105 ${
              isMaroon
                ? 'border-[#D9A73D]/40 bg-[#4A0E17]/75'
                : 'border-[#B8860B]/30 bg-[#FBF6EE]'
            }`}
          >
            {renderKindIcon(kind, isMaroon ? 'text-[#EBD191]' : 'text-[#9C3D0A]')}
          </div>

          <h3
            className={`font-editorial text-lg font-semibold leading-snug ${
              isMaroon ? 'text-[#FBF6EE]' : 'text-[#4A0E17]'
            }`}
          >
            {title}
          </h3>
          <p
            className={`mt-1.5 max-w-[260px] text-sm leading-relaxed ${
              isMaroon ? 'text-[#EBD191]/85' : 'text-[#614346]'
            }`}
          >
            {subtitle}
          </p>

          <p
            className={`mt-3 text-xs tracking-wide ${
              isMaroon ? 'text-[#D9A73D]/75' : 'text-[#8C6423]'
            }`}
          >
            Photo Space · Ratio {recommendedRatio}
          </p>

          <button
            type="button"
            onClick={triggerUpload}
            className={`mt-4 inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isMaroon
                ? 'border border-[#D9A73D]/60 bg-[#4A0E17]/60 text-[#FBF6EE] hover:bg-[#D9A73D] hover:text-[#2C070D] focus-visible:outline-[#EBD191]'
                : 'border border-[#9C3D0A]/35 bg-[#FBF6EE] text-[#4A0E17] hover:bg-[#4A0E17] hover:text-[#FBF6EE] focus-visible:outline-[#C85A17]'
            }`}
          >
            <ImagePlus className="h-3.5 w-3.5 shrink-0" />
            <span>Preview Photo</span>
          </button>

          {uploadError && (
            <p className="mt-2 max-w-[260px] text-xs text-red-500" role="alert">
              {uploadError}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
