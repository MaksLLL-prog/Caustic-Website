import React from 'react';
import { motion } from 'motion/react';

export const CrystalPreloader: React.FC = () => {
  return (
    <motion.div
      key="caustic-preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#09080D]"
    >
      {/* Ambient refractive glow behind the crystal */}
      <motion.div
        initial={{ opacity: 0.35, scale: 0.85 }}
        animate={{ opacity: [0.35, 0.75, 0.45], scale: [0.85, 1.1, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(155,120,245,0.28)_0%,rgba(56,189,248,0.14)_45%,transparent_72%)] blur-2xl"
      />

      {/* Shimmering Faceted Caustic Crystal */}
      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.84, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <motion.svg
            viewBox="0 0 64 88"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-24 w-[72px] drop-shadow-[0_0_28px_rgba(155,120,245,0.5)]"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <defs>
              <linearGradient
                id="preloader-crystal-body"
                x1="12"
                y1="4"
                x2="52"
                y2="84"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#22D3EE" />
                <stop offset="45%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>

              <linearGradient
                id="preloader-crystal-shimmer"
                x1="0"
                y1="0"
                x2="64"
                y2="88"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#E0F2FE" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                <animateTransform
                  attributeName="gradientTransform"
                  type="translate"
                  from="-64 -88"
                  to="64 88"
                  dur="1.05s"
                  repeatCount="indefinite"
                />
              </linearGradient>
            </defs>

            {/* Outer diamond silhouette */}
            <path
              d="M32 4L56 44L32 84L8 44L32 4Z"
              fill="url(#preloader-crystal-body)"
            />

            {/* Left / right / inner facets for refractive depth */}
            <path
              d="M32 4L32 84L8 44L32 4Z"
              fill="#38BDF8"
              fillOpacity="0.32"
            />
            <path
              d="M32 4L56 44L32 44L32 4Z"
              fill="#C4B5FD"
              fillOpacity="0.35"
            />
            <path
              d="M32 44L56 44L32 84L32 44Z"
              fill="#312E81"
              fillOpacity="0.35"
            />

            {/* Sweeping specular highlight */}
            <path
              d="M32 4L56 44L32 84L8 44L32 4Z"
              fill="url(#preloader-crystal-shimmer)"
            />

            {/* Crisp facet edge lines */}
            <path
              d="M32 4L56 44L32 84L8 44L32 4ZM32 4V84M8 44H56"
              stroke="#F4F0FA"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.div>

        {/* Sleek refractive loading beam */}
        <div className="mt-6 h-[2px] w-28 overflow-hidden rounded-full bg-[#282333]">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 0.85,
              repeat: Infinity,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#9B78F5] to-[#B69AFF]"
          />
        </div>
      </div>
    </motion.div>
  );
};
