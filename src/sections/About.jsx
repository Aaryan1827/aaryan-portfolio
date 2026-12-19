import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { content } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '-80px' };

function splitWordToken(token) {
  const match = token.match(/^([^.,!?;:]*)([.,!?;:]*)$/);
  if (!match) return { core: token, punctuation: '' };
  return { core: match[1], punctuation: match[2] };
}

function ScrollWord({
  token,
  progress,
  range,
  highlightWords,
  prefersReducedMotion,
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const { core, punctuation } = splitWordToken(token);

  const isWhite = highlightWords.white?.includes(core);
  const isAccent = highlightWords.accent?.includes(core);

  const wordColorClass = isAccent
    ? 'text-accent'
    : isWhite
      ? 'text-white'
      : 'text-text-muted';

  return (
    <motion.span
      style={prefersReducedMotion ? { opacity: 1 } : { opacity }}
      className="inline-block"
    >
      <span className={wordColorClass}>{core}</span>
      {punctuation && <span className="text-text-muted">{punctuation}</span>}
    </motion.span>
  );
}

export function About() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [imageError, setImageError] = useState(false);
  const statementRef = useRef(null);

  const words = content.about.statement.split(' ');

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  const fadeUp = (delay = 0) => ({
    initial: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.6, delay, ease: EASE },
  });

  const statsContainerVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.08 },
    },
  };

  const statCardVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.6, ease: EASE },
    },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-shell"
    >
      <div className="section-inner">
        <motion.div {...fadeUp(0)}>
          <p className="section-label">{content.about.label}</p>
          <h2 id="about-heading" className="section-heading mt-3">
            {content.about.title}
          </h2>
        </motion.div>

        <div className="section-content grid grid-cols-1 lg:grid-cols-[0.38fr_0.62fr] gap-8 lg:gap-12 items-center">
          <motion.div {...fadeUp(0.06)} className="flex">
            <GlassCard className="p-2.5 sm:p-3 rounded-[24px] w-full flex">
              <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[18px] bg-white/[0.03]">
                {!imageError ? (
                  <img
                    src={content.about.photo.src}
                    alt={content.about.photo.alt}
                    width="827"
                    height="938"
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={content.about.photo.alt}
                    className="flex h-full w-full items-center justify-center"
                  >
                    <span className="font-heading text-5xl font-bold tracking-tight text-text-muted">
                      {content.about.photo.initials}
                    </span>
                  </div>
                )}
              </div>
            </GlassCard>
          </motion.div>

          <div className="flex flex-col gap-7">
            <p
              ref={statementRef}
              className="font-heading text-[clamp(28px,4vw,48px)] font-semibold leading-[1.15] tracking-[-0.02em] flex flex-wrap gap-x-[0.26em] gap-y-[0.06em]"
            >
              <span className="sr-only">{content.about.statement}</span>
              {words.map((word, index) => {
                const start = index / words.length;
                const end = Math.min(1, start + 1.25 / words.length);
                return (
                  <span key={`${word}-${index}`} aria-hidden="true">
                    <ScrollWord
                      token={word}
                      progress={smoothProgress}
                      range={[start, end]}
                      highlightWords={content.about.highlightWords}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                  </span>
                );
              })}
            </p>

            <motion.p {...fadeUp(0.12)} className="body-text max-w-[60ch]">
              {content.about.supportingParagraph}
            </motion.p>
          </div>
        </div>

        <motion.div
          variants={statsContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {content.about.stats.map((stat) => (
            <motion.div
              key={stat.value}
              variants={statCardVariants}
              className="flex"
            >
              <GlassCard className="p-7 sm:p-8 flex flex-col justify-between gap-3 w-full">
                <span className="card-title">{stat.value}</span>
                <span className="small-text text-text-muted">{stat.label}</span>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
