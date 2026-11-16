import logo from "@/assets/city-cabs-logo.png.asset.json";

/** Circular "invoice watermark" style trust seal built around the City Cabs logo. */
const FixedFareTrustSeal = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 220 220"
    role="img"
    aria-label="City Cabs Chennai Fixed Fare Guarantee seal — written fare confirmed before your trip"
    className={`text-secondary ${className}`}
  >
    <defs>
      <path id="seal-top" d="M 30 110 A 80 80 0 0 1 190 110" />
      <path id="seal-bottom" d="M 22 110 A 88 88 0 0 0 198 110" />
    </defs>
    <g transform="rotate(-12 110 110)" fill="none" stroke="currentColor">
      <circle cx="110" cy="110" r="104" strokeWidth="5" />
      <circle cx="110" cy="110" r="96" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="110" cy="110" r="62" strokeWidth="2" />
      <g fill="currentColor" stroke="none" fontWeight="800" letterSpacing="2.5" fontSize="13">
        <text><textPath href="#seal-top" startOffset="50%" textAnchor="middle">CITY CABS CHENNAI</textPath></text>
        <text fontSize="11"><textPath href="#seal-bottom" startOffset="50%" textAnchor="middle">★ FIXED FARE GUARANTEE ★</textPath></text>
      </g>
      <image href={logo.url} x="62" y="56" width="96" height="96" opacity="0.28" />
      <circle cx="110" cy="104" r="26" fill="currentColor" stroke="none" opacity="0.9" />
      <path d="M97 104 l9 9 l18 -19" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="text-secondary-foreground" stroke="hsl(var(--secondary-foreground))" />
      <rect x="44" y="140" width="132" height="22" rx="3" fill="currentColor" stroke="none" />
      <text x="110" y="155.5" textAnchor="middle" fontSize="11" fontWeight="800" letterSpacing="1.5" fill="hsl(var(--secondary-foreground))" stroke="none">WRITTEN · FINAL</text>
    </g>
  </svg>
);

export default FixedFareTrustSeal;
