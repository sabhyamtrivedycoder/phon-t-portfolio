import React from 'react';
import { motion } from 'framer-motion';

export const SketchUnderline: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto overflow-visible ${className}`}
    aria-hidden="true"
  >
    <motion.path
      d="M4 12C48 4 118 3 216 11"
      stroke="#587b69"
      strokeWidth="2.8"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.85 }}
      transition={{ duration: 1.4, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
    />
    <motion.path
      d="M14 15C68 10 142 9 202 14"
      stroke="#b96a52"
      strokeWidth="1.5"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.55 }}
      transition={{ duration: 1.2, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
    />
  </svg>
);

export const SketchDivider: React.FC = () => (
  <div className="w-full flex justify-center py-6" aria-hidden="true">
    <svg viewBox="0 0 360 16" fill="none" className="w-56 sm:w-72 opacity-40">
      <motion.path
        d="M6 9C48 3 92 14 138 8C184 2 224 13 272 7C310 3 336 10 354 8"
        stroke="#2b2924"
        strokeWidth="1.4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.3, ease: 'easeOut' }}
      />
    </svg>
  </div>
);

export const SketchCompanionPet: React.FC = () => (
  <motion.div
    className="relative select-none"
    animate={{ y: [0, -6, 0] }}
    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
    title="Desktop companion doodle (CocoBar & Catfish)"
  >
    <svg
      width="128"
      height="96"
      viewBox="0 0 128 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-sm"
    >
      {/* Ground pencil scribble */}
      <path
        d="M16 82C42 79 84 80 112 83"
        stroke="#67635a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
      {/* Cozy curled silhouette */}
      <motion.path
        d="M28 74C22 60 28 38 46 34C51 24 62 21 67 31C79 29 94 37 97 53C100 66 90 76 74 76C58 77 35 78 28 74Z"
        fill="#f5f1e8"
        stroke="#2b2924"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />
      {/* Hand-drawn ears */}
      <path d="M40 36L35 20L50 31" fill="#f5f1e8" stroke="#2b2924" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 31L70 18L74 33" fill="#f5f1e8" stroke="#2b2924" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Calm closed sleeping eyes */}
      <path d="M46 47C48 49 52 49 54 47" stroke="#2b2924" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M62 47C64 49 68 49 70 47" stroke="#2b2924" strokeWidth="1.8" strokeLinecap="round" />
      {/* Little nose + whiskers */}
      <circle cx="58" cy="52" r="1.5" fill="#b96a52" />
      <path d="M36 51L44 52M35 56L44 55" stroke="#67635a" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M72 52L81 51M72 55L82 56" stroke="#67635a" strokeWidth="1.2" strokeLinecap="round" />
      {/* Swishing tail */}
      <motion.g
        style={{ transformOrigin: '96px 63px' }}
        animate={{ rotate: [0, 9, -4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M96 63C108 61 114 50 107 44"
          stroke="#2b2924"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>
      {/* Gentle floating Zzz doodle */}
      <motion.text
        x="86"
        y="24"
        fill="#587b69"
        className="font-hand text-sm"
        animate={{ opacity: [0.3, 0.9, 0.3], y: [24, 18, 24] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        z z
      </motion.text>
    </svg>
  </motion.div>
);

export const SketchCurvedArrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 48 36" fill="none" className={`w-10 h-8 ${className}`} aria-hidden="true">
    <path
      d="M5 7C14 20 26 26 42 25M42 25L34 19M42 25L35 32"
      stroke="#b96a52"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
