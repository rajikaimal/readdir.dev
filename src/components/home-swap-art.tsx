type ArtProps = {
  className?: string;
};

export function FigureScout({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 88" className={className} aria-hidden="true">
      <ellipse cx="32" cy="84" rx="16" ry="3" fill="currentColor" opacity="0.18" />
      <path
        d="M22 78 V58 H42 V78"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M18 40 C18 30 24 24 32 24 C40 24 46 30 46 40 V60 H18 Z"
        fill="currentColor"
      />
      <circle cx="32" cy="18" r="9" fill="currentColor" />
      <path
        d="M20 16 H44"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M23 18 C18 28 16 40 20 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 44 H40"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2"
        opacity="0.45"
      />
    </svg>
  );
}

export function FigureCape({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 88" className={className} aria-hidden="true">
      <ellipse cx="32" cy="84" rx="16" ry="3" fill="currentColor" opacity="0.18" />
      <path d="M20 34 L12 78 H24 L26 50 Z" fill="currentColor" opacity="0.7" />
      <path
        d="M24 78 V58 H42 V78"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M20 40 C20 30 25 25 33 25 C41 25 46 31 46 40 V60 H20 Z"
        fill="currentColor"
      />
      <circle cx="33" cy="18" r="9" fill="currentColor" />
      <path
        d="M24 12 L33 6 L42 13"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 44 H40"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2"
        opacity="0.45"
      />
    </svg>
  );
}

export function FigureWrap({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 88" className={className} aria-hidden="true">
      <ellipse cx="32" cy="84" rx="16" ry="3" fill="currentColor" opacity="0.18" />
      <path
        d="M22 78 V58 H42 V78"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M17 42 C17 31 23 24 32 24 C41 24 47 31 47 42 V62 H17 Z"
        fill="currentColor"
      />
      <circle cx="32" cy="18" r="9" fill="currentColor" />
      <path
        d="M22 20 C26 28 38 28 42 20"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2.4"
        opacity="0.5"
      />
      <path
        d="M40 16 C48 22 50 34 46 44"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FigureGuard({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 64 88" className={className} aria-hidden="true">
      <ellipse cx="32" cy="84" rx="16" ry="3" fill="currentColor" opacity="0.18" />
      <path
        d="M23 78 V58 H41 V78"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M19 39 C19 29 24 24 32 24 C40 24 45 29 45 39 V61 H19 Z"
        fill="currentColor"
      />
      <path d="M16 40 H22 V58 H16 Z" fill="currentColor" />
      <path d="M42 40 H48 V58 H42 Z" fill="currentColor" />
      <circle cx="32" cy="17" r="9" fill="currentColor" />
      <path
        d="M21 15 H43"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M25 45 H39"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2"
        opacity="0.45"
      />
    </svg>
  );
}

export function KunaiMark({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 40 72" className={className} aria-hidden="true">
      <path d="M20 4 L28 28 L20 34 L12 28 Z" fill="currentColor" />
      <rect x="18" y="32" width="4" height="22" rx="1" fill="currentColor" />
      <circle
        cx="20"
        cy="62"
        r="6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
      />
    </svg>
  );
}

export function JacketMark({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 72 64" className={className} aria-hidden="true">
      <path
        d="M18 14 L28 8 H44 L54 14 L66 22 L58 30 L54 26 V56 H18 V26 L14 30 L6 22 Z"
        fill="currentColor"
      />
      <path
        d="M32 10 L36 22 L40 10"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2"
        opacity="0.5"
      />
      <path
        d="M28 34 H44"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2"
        opacity="0.4"
      />
    </svg>
  );
}
