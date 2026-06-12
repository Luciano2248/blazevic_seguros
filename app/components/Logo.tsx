interface LogoProps {
  scrolled?: boolean;
  size?: number;
}

export default function Logo({ scrolled = false, size = 38 }: LogoProps) {
  const isDark = scrolled;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {/* Shield outline fill */}
      <path
        d="M24 4L6 11.5V22c0 10.5 7.8 20.3 18 22.8C34.2 42.3 42 32.5 42 22V11.5L24 4Z"
        fill={isDark ? "#0F3D91" : "white"}
        opacity={isDark ? 1 : 1}
      />
      {/* Inner shield tint */}
      <path
        d="M24 9L10 15.2V23c0 8 5.9 15.4 14 17.5C32.1 38.4 38 31 38 23V15.2L24 9Z"
        fill={isDark ? "#1D4ED8" : "rgba(219,234,254,0.35)"}
      />
      {/* "F" letterform — bold, centered */}
      <rect x="16" y="16" width="10" height="2.5" rx="1.25"
        fill={isDark ? "white" : "#0F3D91"} />
      <rect x="16" y="21" width="7.5" height="2.5" rx="1.25"
        fill={isDark ? "white" : "#0F3D91"} />
      <rect x="16" y="26" width="2.5" height="6" rx="1.25"
        fill={isDark ? "white" : "#0F3D91"} />
      {/* Accent dot — bottom right */}
      <circle cx="31" cy="32" r="4"
        fill={isDark ? "#3B82F6" : "#2563EB"} />
      <circle cx="31" cy="32" r="2"
        fill="white" />
    </svg>
  );
}
