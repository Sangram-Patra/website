import Link from "next/link";

type BrandLogoProps = {
  className?: string;
  href?: string;
};

export default function BrandLogo({
  className = "brand-logo",
  href = "/",
}: BrandLogoProps) {
  const logo = (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 220 44"
      fill="none"
      role="img"
      aria-label="Sangram Patra"
    >
      <g
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M26 6C14 6 10 14 10 22C10 30 14 38 26 38" />
        <path d="M54 6C66 6 70 14 70 22C70 30 66 38 54 38" />
      </g>
      <line
        x1="82"
        y1="5"
        x2="82"
        y2="39"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <text
        x="92"
        y="19"
        fill="currentColor"
        fontFamily="'Clash Display', sans-serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="0.14em"
      >
        SANGRAM
      </text>
      <text
        x="92"
        y="35"
        fill="currentColor"
        fontFamily="'Clash Display', sans-serif"
        fontSize="11.5"
        fontWeight="700"
        letterSpacing="0.14em"
      >
        PATRA
      </text>
    </svg>
  );

  if (!href) {
    return logo;
  }

  return (
    <Link href={href} aria-label="Sangram Patra — Home">
      {logo}
    </Link>
  );
}
