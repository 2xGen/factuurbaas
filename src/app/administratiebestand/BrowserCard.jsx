'use client';

import { useRef } from 'react';
import { FileText, Monitor } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

export default function BrowserCard() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [64, -160]);

  return (
    <div ref={ref} className="lg:pb-28">
      <motion.div
        style={reduce ? undefined : { y }}
        initial={reduce ? false : { opacity: 0, x: 36 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="overflow-hidden rounded-[1.35rem] border border-ink/10 bg-white shadow-paper"
      >
        <div className="flex items-center gap-2 border-b border-ink/10 px-5 py-3.5">
          <span className="h-2 w-2 rounded-full bg-ink/15" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-ink/15" aria-hidden />
          <span className="h-2 w-2 rounded-full bg-ink/15" aria-hidden />
          <span className="ml-2 font-mono text-[11px] tracking-wide text-ink-400">factuurbaas.nl</span>
        </div>
        <div className="grid sm:grid-cols-2">
          <div className="border-b border-ink/10 px-6 py-8 sm:border-b-0 sm:border-r">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-paper">
              <Monitor className="h-5 w-5 text-ink" strokeWidth={1.5} aria-hidden />
            </span>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ember">FactuurBaas</p>
            <p className="mt-3 font-display text-[2rem] leading-none tracking-[-0.03em]">Onze software</p>
          </div>
          <div className="bg-paper-50 px-6 py-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/10 bg-white">
              <FileText className="h-5 w-5 text-ember" strokeWidth={1.5} aria-hidden />
            </span>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-400">Mijn administratie</p>
            <p className="mt-3 font-display text-[2rem] leading-none tracking-[-0.03em]">Jouw bestand</p>
          </div>
        </div>
        <p className="border-t border-ink/10 px-6 py-4 text-sm leading-relaxed text-ink-500">
          Jouw bestand wordt rechtstreeks in je browser verwerkt.
        </p>
      </motion.div>
    </div>
  );
}
