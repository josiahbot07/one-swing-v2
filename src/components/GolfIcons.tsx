export type GolfIconType =
  | 'swing-path'
  | 'stopwatch'
  | 'flag'
  | 'golf-bag'
  | 'tee'
  | 'target';

interface GolfIconProps {
  type: GolfIconType;
  size?: number;
  color?: string;
  className?: string;
}

export function GolfIcon({ type, size = 18, color = 'currentColor', className = '' }: GolfIconProps) {
  const props = {
    xmlns: 'http://www.w3.org/2000/svg',
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
  };

  switch (type) {
    // Golf club with swing arc
    case 'swing-path':
      return (
        <svg {...props}>
          <path
            d="M6 4c4 0 7 3 9 7"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
          <path
            d="M15 11l1.5 9M14.5 20.5c0 .83-1.12 1.5-2.5 1.5s-2.5-.67-2.5-1.5S10.62 19 12 19s2.5.67 2.5 1.5z"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="9" r="2.5" fill={color} />
        </svg>
      );

    // Stopwatch
    case 'stopwatch':
      return (
        <svg {...props}>
          <circle cx="12" cy="13" r="8" stroke={color} strokeWidth="2" />
          <path d="M12 9v4l2.5 2.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 2h4" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M12 2v2" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M18.5 5.5l1 1" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // Golf flag/pin
    case 'flag':
      return (
        <svg {...props}>
          <path d="M5 22V2" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M5 2l12 4-12 4" fill={color} />
          <ellipse cx="5" cy="22" rx="4" ry="1.5" stroke={color} strokeWidth="1.5" fill="none" />
        </svg>
      );

    // Golf bag
    case 'golf-bag':
      return (
        <svg {...props}>
          <path
            d="M8 6h8l1 14H7L8 6z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M8 6c0-2 1.5-4 4-4s4 2 4 4" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M10 6V3" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 6V4" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 6V2" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7 20h10" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M9 20v2M15 20v2" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // Golf tee with ball
    case 'tee':
      return (
        <svg {...props}>
          <circle cx="12" cy="6" r="3.5" stroke={color} strokeWidth="2" />
          <path d="M12 9.5v4" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M9 22l3-8.5 3 8.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    // Target/bullseye
    case 'target':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="5.5" stroke={color} strokeWidth="2" />
          <circle cx="12" cy="12" r="2" fill={color} />
        </svg>
      );
  }
}
