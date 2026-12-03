import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  markOnly?: boolean;
};

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={cn("brand-logo-mark", className)}
      focusable="false"
      viewBox="0 0 64 64"
    >
      <defs>
        <linearGradient id="b2flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#38BDF8" />
          <stop offset="0.55" stopColor="#818CF8" />
          <stop offset="1" stopColor="#E879F9" />
        </linearGradient>
        <radialGradient id="b2node" cx="0.38" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#F5D0FE" />
          <stop offset="0.55" stopColor="#E879F9" />
          <stop offset="1" stopColor="#818CF8" />
        </radialGradient>
      </defs>
      <circle cx="47" cy="32" r="12.5" fill="#E879F9" opacity="0.16" />
      <path
        d="M8 17 H22 C32 17 35 24 40 28.5"
        fill="none"
        stroke="url(#b2flow)"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M8 32 H40"
        fill="none"
        stroke="url(#b2flow)"
        strokeLinecap="round"
        strokeWidth="5.5"
      />
      <path
        d="M8 47 H22 C32 47 35 40 40 35.5"
        fill="none"
        stroke="url(#b2flow)"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M47 16.5 V23"
        fill="none"
        stroke="#22D3EE"
        strokeLinecap="round"
        strokeWidth="1.5"
        opacity="0.8"
      />
      <path
        d="M47 41 V47.5"
        fill="none"
        stroke="#38BDF8"
        strokeLinecap="round"
        strokeWidth="1.5"
        opacity="0.8"
      />
      <circle cx="47" cy="13.5" r="3" fill="#22D3EE" />
      <circle cx="47" cy="50.5" r="3" fill="#38BDF8" />
      <circle cx="47" cy="32" r="8.5" fill="url(#b2node)" />
      <circle cx="44.5" cy="29.5" r="1.2" fill="#FFFFFF" opacity="0.9" />
      <circle cx="47" cy="32" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function BrandLogo({ className, markOnly = false }: BrandLogoProps) {
  return (
    <span className={cn("brand-logo", className)}>
      <BrandMark />
      {markOnly ? null : (
        <span className="brand-logo-wordmark">CANTEROLAB</span>
      )}
    </span>
  );
}
