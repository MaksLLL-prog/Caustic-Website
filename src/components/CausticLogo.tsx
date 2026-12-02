import React, { useState } from 'react';

interface CausticLogoProps {
  className?: string;
}

export const CAUSTIC_LOGO_SRC =
  '/assets/aistudio/Caustic_Crystal_Gradient_Logo-no-bg-preview__carve.photos__dd88b8e6.png';

export const CausticLogo: React.FC<CausticLogoProps> = ({
  className = 'h-7 w-auto',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="inline-flex items-center gap-2 text-[#F4F0FA]">
        <svg
          viewBox="0 0 24 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-4 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M12 2L22 16L12 30L2 16L12 2Z"
            fill="#9B78F5"
            fillOpacity="0.25"
            stroke="#B69AFF"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M12 2V30M2 16H22" stroke="#B69AFF" strokeOpacity="0.6" strokeWidth="1.2" />
        </svg>
        <span className="text-[17px] font-semibold tracking-tight lowercase">
          caustic
        </span>
      </span>
    );
  }

  return (
    <img
      src={CAUSTIC_LOGO_SRC}
      alt="caustic"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`select-none object-contain ${className}`}
    />
  );
};
