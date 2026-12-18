import type {EditorialPlateVariant} from '../types/portal';

interface EditorialPlateProps {
  variant: EditorialPlateVariant;
  plateLabel: string;
  coordinates: string;
  className?: string;
}

export function EditorialPlate({
  variant,
  plateLabel,
  coordinates,
  className = 'aspect-[16/10]',
}: EditorialPlateProps) {
  const isDambadeniya = variant === 'dambadeniya';

  return (
    <div
      className={`relative overflow-hidden select-none ${
        isDambadeniya
          ? 'bg-gradient-to-br from-[#0B1F3A] via-[#133159] to-[#1B4270] text-white'
          : 'bg-gradient-to-br from-[#0D3324] via-[#14532D] to-[#0E4A6B] text-white'
      } ${className}`}
      aria-hidden="true"
    >
      {/* Subtle architectural coordinate grid */}
      <svg
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <g stroke="white" strokeOpacity="0.08" strokeWidth="1">
          <line x1="0" y1="80" x2="640" y2="80" />
          <line x1="0" y1="160" x2="640" y2="160" />
          <line x1="0" y1="240" x2="640" y2="240" />
          <line x1="0" y1="320" x2="640" y2="320" />
          <line x1="128" y1="0" x2="128" y2="400" />
          <line x1="256" y1="0" x2="256" y2="400" />
          <line x1="384" y1="0" x2="384" y2="400" />
          <line x1="512" y1="0" x2="512" y2="400" />
        </g>

        {isDambadeniya ? (
          <>
            {/* Topographic elevation contours & stylized fortified Maligagala rock profile */}
            <path
              d="M-20 330C90 315 160 225 250 182C310 154 378 158 438 198C512 248 565 305 660 326"
              stroke="#7DD3FC"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />
            <path
              d="M20 350C125 322 185 248 262 208C318 180 374 184 428 222C492 268 548 320 630 344"
              stroke="#7DD3FC"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            <path
              d="M65 370C160 338 212 278 278 242C326 216 368 220 412 252C466 290 518 336 590 362"
              stroke="white"
              strokeOpacity="0.16"
              strokeWidth="1"
            />
            {/* Rock citadel silhouette */}
            <path
              d="M70 332L145 274L210 198L252 162H372L420 196L495 270L578 332H70Z"
              fill="#061428"
              fillOpacity="0.45"
              stroke="#BAE6FD"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
            {/* Palace platform terrace lines */}
            <path
              d="M244 162H380M266 146H358M288 146V134H336V146"
              stroke="#E0F2FE"
              strokeOpacity="0.72"
              strokeWidth="1.4"
            />
            {/* Subtle temple stepped silhouette at foot */}
            <path
              d="M122 332V306H164V332M116 306L143 288L170 306H116Z"
              stroke="#7DD3FC"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <circle cx="312" cy="118" r="2.5" fill="#7DD3FC" />
          </>
        ) : (
          <>
            {/* Flowing Deduru Oya river basin contour & channel lines */}
            <path
              d="M-30 140C90 135 125 225 235 232C345 239 390 145 505 152C575 156 615 190 670 198"
              stroke="#86EFAC"
              strokeOpacity="0.55"
              strokeWidth="2.2"
            />
            <path
              d="M-30 162C85 158 128 248 238 255C348 262 396 168 510 175C578 179 616 212 670 220"
              stroke="#7DD3FC"
              strokeOpacity="0.6"
              strokeWidth="1.8"
            />
            <path
              d="M-30 116C98 112 135 202 238 208C342 214 388 122 505 128C578 132 618 166 670 174"
              stroke="white"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <path
              d="M-30 188C84 184 128 274 240 280C350 286 398 194 512 200C580 204 618 236 670 244"
              stroke="white"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            {/* Reservoir basin highlight */}
            <ellipse
              cx="315"
              cy="206"
              rx="86"
              ry="42"
              fill="#38BDF8"
              fillOpacity="0.12"
              stroke="#BAE6FD"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            {/* Tributary curves */}
            <path
              d="M285 60C298 112 275 148 296 186"
              stroke="#86EFAC"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <path
              d="M420 335C405 288 430 250 402 215"
              stroke="#86EFAC"
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <circle cx="315" cy="206" r="3" fill="#86EFAC" />
          </>
        )}
      </svg>

      {/* Subtle bottom scrim so serif title remains crisp over linework */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#061428]/60 via-[#061428]/20 to-transparent"
      />

      {/* Quiet plate metadata in corners (no pills, clean typography) */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6">
        <div className="flex items-center justify-between gap-4 text-xs text-sky-100/80 tracking-wide">
          <span>{plateLabel}</span>
          <span className="tabular-nums">{coordinates}</span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <span className="font-display text-2xl sm:text-[1.65rem] font-medium tracking-tight text-white/95">
            {isDambadeniya ? 'XIII c. · Maligagala' : '142 km · Wayamba Basin'}
          </span>
          <span className="text-xs text-sky-200/75 tabular-nums">
            {isDambadeniya ? 'Fig. A' : 'Fig. B'}
          </span>
        </div>
      </div>
    </div>
  );
}
