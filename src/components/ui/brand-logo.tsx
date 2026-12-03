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
      fill="none"
      focusable="false"
      viewBox="0 0 64 64"
    >
      <path
        d="M30.5 14.5a17.5 17.5 0 1 0 0 35"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="8"
      />
      <path
        d="M40 14.5v28h13"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="8"
      />
      <path
        className="brand-logo-mark-accent"
        d="M41 52h12"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="6"
      />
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
