import React, { useId } from 'react';

export const HeroFlameDoodle: React.FC<{ className?: string }> = ({
  className = 'h-14 w-12',
}) => (
  <svg
    viewBox="0 0 64 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M35 4C35 16 24 22 24 33C24 37 26 40 29 41C25 36 27 30 33 27C32 34 39 38 41 46C44 39 49 34 48 24C55 31 59 41 56 53C53 64 43 72 31 72C17 72 8 62 9 48C10 34 21 25 23 15C27 11 31 7 35 4Z"
      fill="#EEEEEC"
    />
    <path
      d="M31 46C26 50 24 56 27 61C29 64 33 65 36 63C39 61 40 56 37 52C36 55 34 56 32 55C30 53 31 49 31 46Z"
      fill="#0C0C0E"
    />
  </svg>
);

export const HeroAboutScript: React.FC<{ className?: string }> = ({
  className = 'w-44 h-14',
}) => (
  <svg
    viewBox="0 0 220 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <text
      x="10"
      y="38"
      fill="#F4F4F0"
      fontFamily="'Permanent Marker', cursive"
      fontSize="30"
      letterSpacing="0.5"
      transform="rotate(-4 10 38)"
    >
      About ME
    </text>
    <path
      d="M12 49C62 43 132 39 194 40"
      stroke="#F4F4F0"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M34 57C80 51 142 47 188 48"
      stroke="#C6FF33"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const HeroPinkSmiley: React.FC<{ className?: string }> = ({
  className = 'h-16 w-20',
}) => (
  <svg
    viewBox="0 0 96 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left X eye */}
    <path
      d="M14 22L32 42M34 18L14 44"
      stroke="#FF1E6E"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    {/* Right X eye */}
    <path
      d="M52 14L72 34M74 12L52 36"
      stroke="#FF1E6E"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    {/* Grin arc */}
    <path
      d="M22 57C39 67 62 63 79 44"
      stroke="#FF1E6E"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

export const HeroCircularStamp: React.FC<{ className?: string }> = ({
  className = 'h-32 w-32',
}) => {
  const pathId = useId();

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <path
          id={pathId}
          d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
        />
      </defs>
      <g className="origin-center motion-safe:animate-[spin_22s_linear_infinite]">
        <text
          fill="#F4F4F0"
          fontSize="10.4"
          fontWeight="700"
          fontFamily="'IBM Plex Mono', monospace"
          letterSpacing="2.4"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            CREATIVE · STORYTELLER · DESIGNER ·
          </textPath>
        </text>
      </g>
      {/* Center neon-pink spiral/glyph */}
      <circle
        cx="70"
        cy="70"
        r="24"
        stroke="#FF1E6E"
        strokeWidth="3.5"
        strokeDasharray="110 18"
      />
      <path
        d="M56 79L70 54L82 78M62 69H77"
        stroke="#FF1E6E"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const HeroChibiMascot: React.FC<{ className?: string }> = ({
  className = 'h-28 w-28',
}) => (
  <svg
    viewBox="0 0 130 130"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Crossed skate/bone strokes behind */}
    <path
      d="M22 22L108 106M106 24L22 104"
      stroke="#EEEEEC"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <path
      d="M22 22L108 106M106 24L22 104"
      stroke="#0C0C0E"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Spiky hair & skull head */}
    <path
      d="M65 20C84 20 98 33 101 51L107 58L97 65C97 83 84 98 66 99C46 100 32 86 31 66L22 57L32 49C34 32 47 20 65 20Z"
      fill="#0C0C0E"
      stroke="#EEEEEC"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    {/* Face cutout */}
    <path
      d="M44 57C44 47 54 42 66 42C78 42 88 49 88 61C88 76 78 88 65 88C52 88 44 76 44 57Z"
      fill="#EEEEEC"
      stroke="#0C0C0E"
      strokeWidth="2.5"
    />
    {/* Hair bangs */}
    <path
      d="M36 48L50 38L56 50L68 35L74 49L89 40L94 53"
      stroke="#0C0C0E"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Crossed X eyes */}
    <path
      d="M52 57L60 65M60 57L52 65M71 57L79 65M79 57L71 65"
      stroke="#0C0C0E"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Small mouth stitch */}
    <path
      d="M60 76H71"
      stroke="#0C0C0E"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Tiny acid-lime halo dot */}
    <circle cx="96" cy="28" r="5" fill="#C6FF33" />
  </svg>
);

export const HeroStarburst: React.FC<{ className?: string }> = ({
  className = 'h-20 w-20',
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M50 3L58 34L84 13L69 41L98 46L70 57L91 81L60 69L59 98L46 70L24 91L36 62L6 60L33 46L13 21L41 35L50 3Z"
      fill="#0C0C0E"
      stroke="#EEEEEC"
      strokeWidth="3.5"
      strokeLinejoin="miter"
    />
    <path
      d="M50 18L55 39L73 25L62 44L83 48L63 55L77 72L56 63L55 83L47 64L32 78L40 57L20 56L38 46L24 29L44 39L50 18Z"
      fill="#EEEEEC"
    />
  </svg>
);

export const HeroPinkFlameTail: React.FC<{ className?: string }> = ({
  className = 'h-48 w-44',
}) => (
  <svg
    viewBox="0 0 180 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 162C46 164 82 178 112 152C146 123 166 76 144 30C138 18 128 12 122 20C115 30 124 49 116 64C108 79 97 73 97 56C97 44 90 36 82 42C73 48 80 68 74 86C68 103 55 102 52 84"
      stroke="#FF1E6E"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M96 142C116 128 131 106 135 84"
      stroke="#FF1E6E"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

export const HeroBracketL: React.FC<{ className?: string }> = ({
  className = 'h-12 w-12',
}) => (
  <svg
    viewBox="0 0 56 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M8 8V48H48V35H21V8H8Z" fill="#EEEEEC" />
  </svg>
);

export const HeroStarDivider: React.FC<{ className?: string }> = ({
  className = 'h-3.5 w-3.5',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 1L14.3 8.2L21.5 5.5L16.5 11.4L23 14.5L15.6 15.3L17.5 22.5L12 17.1L6.5 22.5L8.4 15.3L1 14.5L7.5 11.4L2.5 5.5L9.7 8.2L12 1Z"
      fill="#C6FF33"
    />
  </svg>
);

export const HeroPixelCursor: React.FC<{ className?: string }> = ({
  className = 'h-7 w-7',
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M9 3V13L6 10L4 12L10 21H20L22 14V9L19 9V11H17V7H14V11H12V3H9Z"
      fill="#EEEEEC"
      stroke="#0C0C0E"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  </svg>
);
