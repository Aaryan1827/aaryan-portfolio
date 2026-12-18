import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '-80px' };

export function SectionPlaceholder({ id, index, title }) {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="scroll-mt-24 px-4 sm:px-6 py-24 sm:py-28 min-h-[45vh]"
    >
      <div className="mx-auto max-w-5xl border-t border-white/[0.08] pt-10">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 24 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: EASE }
          }
          className="flex items-baseline gap-3"
        >
          <span className="font-mono text-xs text-accent">{index}</span>
          <h2
            id={`${id}-heading`}
            className="font-heading text-xl sm:text-2xl font-semibold tracking-tight text-text-primary"
          >
            {title}
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
