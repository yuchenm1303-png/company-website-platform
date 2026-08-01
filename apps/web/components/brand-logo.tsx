type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className={`brand-lockup${compact ? " is-compact" : ""}`}>
      <svg
        className="brand-symbol"
        viewBox="0 0 48 48"
        role="img"
        aria-label="NEXORA 临时品牌标志"
      >
        <path d="M7 40V8h8.4l17.2 20.3V8H41v32h-8.4L15.4 19.7V40H7Z" fill="currentColor" />
        <path d="M30.4 8H41v10.6L30.4 8Z" fill="var(--brand-signal)" />
      </svg>
      {!compact && (
        <span className="brand-wording">
          <strong>NEXORA</strong>
          <small>INDUSTRIAL INTELLIGENCE</small>
        </span>
      )}
    </span>
  );
}
