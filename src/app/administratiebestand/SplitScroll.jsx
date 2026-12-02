'use client';

import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/** Heading stays put on large screens while the longer column scrolls past it. `side` alternates which column holds the heading. */
export default function SplitScroll({ heading, children, side = 'start' }) {
  const reduce = useReducedMotion();
  const flipped = side === 'end';

  return (
    <div
      className={`grid items-start gap-12 lg:gap-24 ${
        flipped ? 'lg:grid-cols-[1.18fr_0.82fr]' : 'lg:grid-cols-[0.82fr_1.18fr]'
      }`}
    >
      <motion.div
        className={`lg:sticky lg:top-32 lg:z-10 lg:self-start lg:bg-paper ${flipped ? 'lg:order-2' : ''}`}
        initial={reduce ? false : { opacity: 0, x: flipped ? 36 : -36 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        {heading}
      </motion.div>
      <motion.div
        className={flipped ? 'lg:order-1' : undefined}
        initial={reduce ? false : { opacity: 0, x: flipped ? -36 : 36 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
