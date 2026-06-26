export function Logo() {
  return (
    <span className="x:flex x:items-center x:gap-2 x:font-semibold">
      {/* Icon */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Hexagon background */}
        <path
          d="M14 1.5L25.5 8.5V19.5L14 26.5L2.5 19.5V8.5L14 1.5Z"
          fill="hsl(var(--nextra-primary-hue) var(--nextra-primary-saturation) var(--nextra-primary-lightness))"
        />
        {/* Stylized "S" curve */}
        <path
          d="M10.5 10
             C 10.5 8, 14 7.5, 14 10
             C 14 12.5, 9 12, 9 15
             C 9 18, 14 20, 17.5 18"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Small accent dot */}
        <circle cx="18" cy="9" r="1.5" fill="white" opacity="0.8" />
      </svg>

      {/* Text */}
      <span className="x:text-lg x:tracking-tight">
        <span>sunyfg</span>
        <span className="x:opacity-50">/ui</span>
      </span>
    </span>
  );
}
