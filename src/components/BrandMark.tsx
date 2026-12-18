interface BrandMarkProps {
  className?: string;
}

export function BrandMark({className = 'w-7 h-7'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Minimalist granite monolith silhouette (Athugala) above calm lake horizon */}
      <path
        d="M5 24.5C7.2 19.2 11.4 13 17.5 12.2C22.8 11.5 26.2 15.8 28.4 19.5C29.6 21.5 30.6 23.2 31.2 24.5H5Z"
        fill="currentColor"
        fillOpacity="0.92"
      />
      <path
        d="M17.5 8.2C18.6 8.2 19.4 9.1 19.4 10.2C19.4 10.9 19 11.5 18.4 11.8H16.6C16 11.5 15.6 10.9 15.6 10.2C15.6 9.1 16.4 8.2 17.5 8.2Z"
        fill="currentColor"
      />
      <path
        d="M4 27.2H32"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
      <path
        d="M9 30.2H27"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />
    </svg>
  );
}
