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
    <svg viewBox="0 0 40 80" className={className} aria-hidden="true">
      <path
        d="M20 3.5 C23.2 12 27.4 20.5 28.2 28.5 C28.6 32.2 25.4 35.2 20 36.2 C14.6 35.2 11.4 32.2 11.8 28.5 C12.6 20.5 16.8 12 20 3.5 Z"
        fill="currentColor"
      />
      <path
        d="M20 8.5 V32"
        fill="none"
        stroke="var(--background)"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        d="M14.2 35.2 H25.8 L24.4 38.4 H15.6 Z"
        fill="currentColor"
      />
      <path
        d="M17.1 38.2 H22.9 V58.5 H17.1 Z"
        fill="currentColor"
      />
      <path
        d="M16.6 42.2 H23.4 M16.6 46.4 H23.4 M16.6 50.6 H23.4 M16.6 54.8 H23.4"
        fill="none"
        stroke="var(--background)"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.42"
      />
      <circle
        cx="20"
        cy="67.5"
        r="7.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <circle cx="20" cy="67.5" r="2.1" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function JacketMark({ className }: ArtProps) {
  return (
    <svg viewBox="0 0 80 68" className={className} aria-hidden="true">
      <path
        d="M22 16 L31 8.5 H49 L58 16 L74 24.5 L66.5 34 L60 28.5 V60.5 H20 V28.5 L13.5 34 L6 24.5 Z"
        fill="currentColor"
      />
      <path
        d="M31 9.2 L40 20.5 L49 9.2"
        fill="none"
        stroke="var(--background)"
        strokeWidth="2.1"
        strokeLinejoin="round"
        opacity="0.5"
      />
      <path
        d="M40 20.5 V58"
        fill="none"
        stroke="var(--background)"
        strokeWidth="1.8"
        opacity="0.38"
      />
      <path
        d="M26.5 36.5 H34.5 V45.5 H26.5 Z M45.5 36.5 H53.5 V45.5 H45.5 Z"
        fill="none"
        stroke="var(--background)"
        strokeWidth="1.6"
        opacity="0.4"
      />
      <path
        d="M20 54.5 H60"
        fill="none"
        stroke="var(--background)"
        strokeWidth="1.7"
        opacity="0.32"
      />
      <circle cx="40" cy="30" r="1.5" fill="var(--background)" opacity="0.55" />
      <circle cx="40" cy="38.5" r="1.5" fill="var(--background)" opacity="0.55" />
      <circle cx="40" cy="47" r="1.5" fill="var(--background)" opacity="0.55" />
    </svg>
  );
}
