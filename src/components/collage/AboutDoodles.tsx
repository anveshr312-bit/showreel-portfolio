import React from 'react';

export const AboutGraffitiTag: React.FC<{ className?: string }> = ({
  className = 'w-64 h-40',
}) => (
  <svg
    viewBox="0 0 280 175"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Handstyle graffiti background strokes */}
    <path
      d="M36 68L58 18L76 66M41 50H72M84 68L92 22L118 65L126 19M138 22L152 67L168 20"
      stroke="#0C0C0E"
      strokeWidth="10"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M24 114L62 84L98 112M110 86H158L118 116H168M182 82L178 122M180 96C198 82 224 88 214 116"
      stroke="#0C0C0E"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 146C74 130 164 126 248 134"
      stroke="#0C0C0E"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M198 28L238 18L212 64L254 52"
      stroke="#0C0C0E"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Drip marks */}
    <path
      d="M54 124V156M142 126V162M216 128V150"
      stroke="#0C0C0E"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

export const AboutCollarGraffiti: React.FC<{ className?: string }> = ({
  className = 'w-36 h-16',
}) => (
  <svg
    viewBox="0 0 180 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 44C32 14 68 10 82 32C94 50 118 18 138 28C152 35 156 54 134 60C108 66 56 58 22 64"
      stroke="#0C0C0E"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M16 44C32 14 68 10 82 32C94 50 118 18 138 28C152 35 156 54 134 60C108 66 56 58 22 64"
      stroke="#C6FF33"
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M44 26L54 10M112 18L124 8M146 44L168 38"
      stroke="#C6FF33"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

export const AboutBarcode: React.FC<{ className?: string }> = ({
  className = 'w-28 h-7',
}) => (
  <svg
    viewBox="0 0 120 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="3" height="24" fill="#0C0C0E" />
    <rect x="8" y="2" width="1.5" height="24" fill="#0C0C0E" />
    <rect x="13" y="2" width="4" height="24" fill="#0C0C0E" />
    <rect x="21" y="2" width="2" height="24" fill="#0C0C0E" />
    <rect x="26" y="2" width="5" height="24" fill="#0C0C0E" />
    <rect x="35" y="2" width="1.5" height="24" fill="#0C0C0E" />
    <rect x="40" y="2" width="3" height="24" fill="#0C0C0E" />
    <rect x="47" y="2" width="2" height="24" fill="#0C0C0E" />
    <rect x="52" y="2" width="6" height="24" fill="#0C0C0E" />
    <rect x="62" y="2" width="2" height="24" fill="#0C0C0E" />
    <rect x="68" y="2" width="3.5" height="24" fill="#0C0C0E" />
    <rect x="75" y="2" width="1.5" height="24" fill="#0C0C0E" />
    <rect x="80" y="2" width="4.5" height="24" fill="#0C0C0E" />
    <rect x="88" y="2" width="2" height="24" fill="#0C0C0E" />
    <rect x="94" y="2" width="3" height="24" fill="#0C0C0E" />
    <rect x="101" y="2" width="1.5" height="24" fill="#0C0C0E" />
    <rect x="106" y="2" width="4" height="24" fill="#0C0C0E" />
    <rect x="114" y="2" width="3" height="24" fill="#0C0C0E" />
  </svg>
);

export const AboutCrosshair: React.FC<{ className?: string }> = ({
  className = 'h-6 w-6',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2V22M2 12H22" stroke="#0C0C0E" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="4.5" stroke="#0C0C0E" strokeWidth="1.2" />
  </svg>
);
