import React from 'react';
import { motion } from 'motion/react';

export const CrystalDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 ${className}`}
    >
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-16 origin-right bg-gradient-to-r from-transparent to-[#372D4B] sm:w-28"
      />
      <motion.div
        animate={{ opacity: [0.8, 1, 0.8], scale: [1, 1.07, 1] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <svg
          viewBox="0 0 16 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-3.5 shrink-0 drop-shadow-[0_0_8px_rgba(155,120,245,0.45)]"
        >
          <defs>
            <linearGradient
              id="crystal-divider-grad"
              x1="3"
              y1="1"
              x2="13"
              y2="19"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#9B78F5" stopOpacity="1" />
              <stop offset="100%" stopColor="#B69AFF" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M8 1L14.5 10L8 19L1.5 10L8 1Z"
            fill="url(#crystal-divider-grad)"
            fillOpacity="0.25"
            stroke="url(#crystal-divider-grad)"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M8 1V19M1.5 10H14.5"
            stroke="#F4F0FA"
            strokeOpacity="0.35"
            strokeWidth="0.9"
          />
        </svg>
      </motion.div>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-16 origin-left bg-gradient-to-l from-transparent to-[#372D4B] sm:w-28"
      />
    </div>
  );
};
