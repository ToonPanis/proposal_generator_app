'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

const CONFETTI_COLORS = [
  '#f59e0b', '#10b981', '#3b82f6', '#f43f5e',
  '#8b5cf6', '#06b6d4', '#84cc16', '#fb923c',
];

function ConfettiCannon({ side }: { side: 'left' | 'right' }) {
  const particles = Array.from({ length: 30 });

  return (
    <>
      {particles.map((_, i) => {
        const color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        const size = randomBetween(6, 13);
        const isRect = Math.random() > 0.4;
        // Shoot outward and up from the side
        const xDist = side === 'left'
          ? randomBetween(80, 380)
          : randomBetween(-380, -80);
        const yDist = randomBetween(-320, -60);
        const rotate = randomBetween(-540, 540);
        const delay = randomBetween(0, 0.25);

        return (
          <motion.div
            key={`${side}-${i}`}
            className="absolute rounded-sm pointer-events-none"
            style={{
              width: isRect ? size : size * 0.45,
              height: size,
              backgroundColor: color,
              // Position at each side, vertically centred-ish
              left: side === 'left' ? '0%' : '100%',
              top: '50%',
              originX: 0.5,
              originY: 0.5,
            }}
            initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
            animate={{
              opacity: [1, 1, 0],
              x: xDist,
              y: yDist,
              rotate,
              scale: randomBetween(0.6, 1.3),
            }}
            transition={{
              duration: randomBetween(1.4, 2.2),
              delay,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          />
        );
      })}
    </>
  );
}

export function SuccessAnimation({ clientName }: { clientName: string }) {
  const [showContent, setShowContent] = useState(false);
  const [fire, setFire] = useState(false);

  useEffect(() => {
    // Small delay so the page mounts first
    const t1 = setTimeout(() => setFire(true), 200);
    const t2 = setTimeout(() => setShowContent(true), 600);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 relative overflow-hidden">

      {/* Confetti cannons */}
      {fire && (
        <div className="absolute inset-0 pointer-events-none">
          <ConfettiCannon side="left" />
          <ConfettiCannon side="right" />
        </div>
      )}

      {/* Checkmark circle */}
      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <div className="w-20 h-20 rounded-full bg-zinc-950 flex items-center justify-center mb-8 shadow-lg">
          <motion.svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <motion.path
              d="M8 18L15 25L28 11"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            />
          </motion.svg>
        </div>

        {showContent && (
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
              You&apos;re all set{clientName ? `, ${clientName.split(' ')[0]}` : ''}!
            </h1>
            <p className="text-zinc-500 text-sm mt-2 max-w-xs leading-relaxed">
              Your proposal has been signed and your payment is confirmed. We&apos;ll be in touch shortly to kick things off.
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
