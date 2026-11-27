/** Elementos decorativos inspirados en el logo: destellos dorados y volutas. */
export function Destello({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 0c.6 5.6 2.8 9.6 12 12-9.2 2.4-11.4 6.4-12 12-.6-5.6-2.8-9.6-12-12C9.2 9.6 11.4 5.6 12 0z" />
    </svg>
  );
}

export function Voluta({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 30" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M2 15h34c8 0 10-10 3-11-6-1-7 8-1 9" />
      <path d="M118 15H84c-8 0-10-10-3-11 6-1 7 8 1 9" />
      <circle cx="60" cy="15" r="3.5" fill="currentColor" stroke="none" />
      <circle cx="49" cy="15" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="71" cy="15" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Batidor({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M40 24 56 58" strokeWidth="5" />
      <path d="M40 24c-12-2-26-12-28-18 6-4 22 4 28 18z" />
      <path d="M40 24C30 18 22 8 22 4" />
      <path d="M40 24C34 14 32 6 34 2" />
    </svg>
  );
}
