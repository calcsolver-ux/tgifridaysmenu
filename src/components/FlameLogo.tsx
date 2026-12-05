// Original flame glyph (drawn for this site — not copied from any logo).
export function Flame({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2c1.2 3.2-.6 5.2-2.3 7C8 10.8 7 12.4 7 14.5A5.5 5.5 0 0 0 12.5 20 5.5 5.5 0 0 0 18 14.5c0-1.9-.9-3.4-2-4.6-.4 1.2-1.1 2-2.1 2.4.6-2.8-.3-6.4-1.9-10.3Z" />
      <path d="M12 22a3.2 3.2 0 0 1-3.2-3.2c0-1.9 1.5-3.1 3.2-4.6 1.7 1.5 3.2 2.7 3.2 4.6A3.2 3.2 0 0 1 12 22Z" fill="#fff" opacity="0.85" />
    </svg>
  );
}

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-brand text-white ${className}`}
      aria-hidden="true"
    >
      <Flame className="h-5 w-5" />
    </span>
  );
}
