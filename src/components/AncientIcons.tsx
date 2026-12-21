import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

/**
 * 8-spoked Sudarshana / Kalpa Chakra emblem — studio crest & cosmic wheel
 */
export function ChakraWheelIcon({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="16" strokeOpacity="0.65" />
      <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity="0.2" />
      {/* 8 carved spokes + outer flame serrations */}
      <path d="M32 3V16M32 48V61M3 32H16M48 32H61" />
      <path d="M11.5 11.5L20.7 20.7M43.3 43.3L52.5 52.5M52.5 11.5L43.3 20.7M20.7 43.3L11.5 52.5" />
      <path d="M32 2L35 9H29L32 2Z" fill="currentColor" stroke="none" />
      <path d="M32 62L35 55H29L32 62Z" fill="currentColor" stroke="none" />
      <path d="M2 32L9 29V35L2 32Z" fill="currentColor" stroke="none" />
      <path d="M62 32L55 29V35L62 32Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Ornate recurved Dhanush bow and feathered celestial arrow
 */
export function BowArrowIcon({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Recurved ancient bow */}
      <path d="M17 10C30 14 38 22 38 32C38 42 30 50 17 54" />
      <path d="M17 10C13 13 13 17 17 19" />
      <path d="M17 54C13 51 13 47 17 45" />
      {/* Bowstring */}
      <path d="M17 11L12 32L17 53" strokeOpacity="0.7" strokeWidth="1.6" />
      {/* Celestial arrow */}
      <path d="M8 32H55" />
      <path d="M46 25L57 32L46 39L49 32L46 25Z" fill="currentColor" />
      <path d="M8 32L14 27M13 32L19 27M8 32L14 37M13 32L19 37" />
    </svg>
  );
}

/**
 * Tiered ancient Indian temple Shikhara / Gopuram spire
 */
export function TempleGopuramIcon({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Kalasha finial */}
      <path d="M32 6V11" />
      <circle cx="32" cy="13.5" r="2.5" fill="currentColor" />
      {/* Stepped temple tiers */}
      <path d="M24 21H40L37 16H27L24 21Z" />
      <path d="M19 30H45L41 21H23L19 30Z" />
      <path d="M14 40H50L45 30H19L14 40Z" />
      {/* Sanctum base & arched portal */}
      <path d="M10 56H54V40H10V56Z" />
      <path d="M26 56V47C26 43.5 28.7 41.5 32 41.5C35.3 41.5 38 43.5 38 47V56" />
      <path d="M6 56H58" />
    </svg>
  );
}

/**
 * Sacred 8-petal Padma Lotus & inner yantra diamond
 */
export function LotusMandalaIcon({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Central crown petal */}
      <path d="M32 10C38 19 40 28 32 41C24 28 26 19 32 10Z" />
      {/* Inner flanking petals */}
      <path d="M32 41C22 36 16 27 16 17C23 20 28 27 32 41Z" />
      <path d="M32 41C42 36 48 27 48 17C41 20 36 27 32 41Z" />
      {/* Outer spreading petals */}
      <path d="M32 45C19 45 10 39 7 29C15 30 23 35 32 45Z" />
      <path d="M32 45C45 45 54 39 57 29C49 30 41 35 32 45Z" />
      {/* Pedestal & sacred diamond */}
      <path d="M14 51C22 48 42 48 50 51" />
      <path d="M22 56H42" strokeOpacity="0.7" />
      <path d="M32 22L35 27L32 32L29 27L32 22Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Sacred Shankha (spiral conch shell) for soundscapes & Vedic audio
 */
export function ConchShankhaIcon({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M14 48C10 38 15 22 28 15C38 10 49 14 51 24C53 33 46 43 35 47C26 50 18 50 14 48Z" />
      <path d="M28 15C34 18 39 24 39 32C39 39 33 44 26 44C21 44 18 40 19 35C20 31 24 29 28 31" />
      <path d="M46 16L54 10M49 23L57 20" strokeOpacity="0.75" />
      <path d="M14 48L10 54L20 51" />
    </svg>
  );
}

/**
 * Ancient Talapatra palm-leaf manuscript scroll tied with cord
 */
export function TalaScrollIcon({ className = 'h-7 w-7', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect x="10" y="16" width="44" height="32" rx="4" />
      <path d="M10 22H54M10 42H54" strokeOpacity="0.5" />
      <circle cx="22" cy="32" r="2.2" fill="currentColor" />
      <circle cx="42" cy="32" r="2.2" fill="currentColor" />
      <path d="M27 29H37M27 35H37" />
      {/* Carved scroll end-rods */}
      <path d="M6 14V50M58 14V50" strokeWidth="2.6" />
      <circle cx="6" cy="12" r="2" fill="currentColor" />
      <circle cx="6" cy="52" r="2" fill="currentColor" />
      <circle cx="58" cy="12" r="2" fill="currentColor" />
      <circle cx="58" cy="52" r="2" fill="currentColor" />
    </svg>
  );
}

/**
 * Ornate downward-pointing celestial arrow for the initial scroll affordance
 */
export function ArrowScrollAffordanceIcon({
  className = 'h-12 w-7',
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 36 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Feathered fletching */}
      <path d="M18 6L11 13M18 12L11 19M18 6L25 13M18 12L25 19" />
      {/* Ornate shaft with central sacred diamond */}
      <path d="M18 6V52" />
      <path d="M18 24L22 29L18 34L14 29L18 24Z" fill="currentColor" />
      {/* Sculpted barbed arrowhead */}
      <path d="M10 44L18 59L26 44L18 49L10 44Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Ornate carved temple corner bracket filigree for maximalist frames
 */
export function OrnateCornerFiligree({
  className = 'h-10 w-10',
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M3 45V9C3 5.7 5.7 3 9 3H45" />
      <path d="M9 38V13C9 10.8 10.8 9 13 9H38" strokeOpacity="0.6" />
      <path d="M3 3L15 15" strokeOpacity="0.7" />
      <path d="M13 13L18 13L13 18Z" fill="currentColor" stroke="none" />
      <circle cx="9" cy="9" r="2.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/**
 * Monumental temple lintel divider with central lotus medallion & tapered brass spears
 */
export function CarvedDivider({ className = 'w-full' }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 text-[#E6A93C] ${className}`}
    >
      <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#E6A93C]/45 to-[#E6A93C]/85" />
      <svg
        viewBox="0 0 120 28"
        fill="none"
        className="h-7 w-28 shrink-0"
      >
        <path
          d="M4 14H40M80 14H116"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeOpacity="0.7"
        />
        <path
          d="M40 14L48 9L52 14L48 19L40 14Z"
          fill="currentColor"
          fillOpacity="0.65"
        />
        <path
          d="M80 14L72 9L68 14L72 19L80 14Z"
          fill="currentColor"
          fillOpacity="0.65"
        />
        <circle cx="60" cy="14" r="9" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M60 7L64 14L60 21L56 14L60 7Z"
          fill="currentColor"
        />
      </svg>
      <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#E6A93C]/45 to-[#E6A93C]/85" />
    </div>
  );
}

/**
 * Large ceremonial Mandala / Chakra halo rendered behind the monumental gate title reveal
 */
export function SacredMandalaBackdrop({
  className = 'h-[420px] w-[420px]',
  ...props
}: IconProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="200" cy="200" r="184" strokeWidth="1" strokeOpacity="0.35" strokeDasharray="4 6" />
      <circle cx="200" cy="200" r="164" strokeWidth="1.4" strokeOpacity="0.45" />
      <circle cx="200" cy="200" r="126" strokeWidth="1" strokeOpacity="0.35" />
      <circle cx="200" cy="200" r="88" strokeWidth="1.2" strokeOpacity="0.4" />
      {/* 16 radiating lotus petals */}
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = idx * 22.5;
        return (
          <g key={angle} transform={`rotate(${angle} 200 200)`}>
            <path
              d="M200 36C212 68 212 96 200 112C188 96 188 68 200 36Z"
              strokeWidth="1.1"
              strokeOpacity="0.42"
            />
            <line
              x1="200"
              y1="112"
              x2="200"
              y2="168"
              strokeWidth="0.9"
              strokeOpacity="0.3"
            />
          </g>
        );
      })}
      {/* Inner 8-pointed star yantra */}
      <rect
        x="138"
        y="138"
        width="124"
        height="124"
        strokeWidth="1.2"
        strokeOpacity="0.4"
      />
      <rect
        x="138"
        y="138"
        width="124"
        height="124"
        transform="rotate(45 200 200)"
        strokeWidth="1.2"
        strokeOpacity="0.4"
      />
    </svg>
  );
}
