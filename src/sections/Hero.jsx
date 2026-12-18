import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { SocialLinks } from '../components/SocialLinks';
import { content } from '../data/content';
import { useCanHover } from '../hooks/useCanHover';
import { useLenis } from '../hooks/useLenis';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];

export function Hero() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const canHover = useCanHover();
  const { scrollToTarget } = useLenis();

  const words = content.heroRotating.words;
  const [wordIndex, setWordIndex] = useState(0);

  const longestWord = words.reduce(
    (longest, current) => (current.length > longest.length ? current : longest),
    ''
  );

  useEffect(() => {
    if (prefersReducedMotion || words.length <= 1) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2200);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, words.length]);

  const headlineParts = content.headline.split('•').map((part) => part.trim());
  const nameLines = content.nameLines ?? [content.name];

  const fadeRise = (delay) => ({
    initial: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.7, delay, ease: EASE },
  });

  const handleViewProjects = (event) => {
    event.preventDefault();
    scrollToTarget('#projects', { offset: -96 });
  };

  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-center px-4 sm:px-6 pt-28 pb-20 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_390px] items-center gap-10 xl:gap-12">
          <div>
            <motion.p
              {...fadeRise(0.05)}
              className="mb-4 font-mono text-sm sm:text-[15px] uppercase tracking-[0.2em] text-text-muted flex flex-wrap items-center gap-x-3 gap-y-1"
            >
              {headlineParts.map((part, index) => (
                <span key={part} className="inline-flex items-center gap-3">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-accent">
                      •
                    </span>
                  )}
                  <span>{part}</span>
                </span>
              ))}
            </motion.p>

            <h1 className="font-heading text-[clamp(40px,6.5vw,88px)] font-bold tracking-[-0.01em] leading-[1.0] text-text-primary">
              {nameLines.map((line, index) => (
                <span
                  key={line}
                  className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
                >
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? { y: 0 } : { y: '100%' }}
                    animate={{ y: 0 }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : {
                            duration: 0.7,
                            delay: 0.14 + index * 0.09,
                            ease: EASE,
                          }
                    }
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              {...fadeRise(0.28)}
              className="mt-6 font-heading text-[clamp(22px,2.8vw,34px)] font-semibold tracking-[-0.015em] leading-[1.2] text-text-primary"
            >
              <span>{content.heroRotating.prefix} </span>
              {prefersReducedMotion ? (
                <span className="text-accent">
                  {content.heroRotating.staticFallback}
                </span>
              ) : (
                <span className="inline-grid items-baseline overflow-hidden py-1 -my-1 align-bottom">
                  <span
                    aria-hidden="true"
                    className="col-start-1 row-start-1 invisible pointer-events-none select-none"
                  >
                    {longestWord}
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={words[wordIndex]}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="col-start-1 row-start-1 text-accent"
                    >
                      {words[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              )}
            </motion.p>

            <motion.p
              {...fadeRise(0.36)}
              className="mt-5 max-w-[56ch] text-[18px] sm:text-[20px] leading-relaxed text-text-muted"
            >
              {content.intro}
            </motion.p>

            <motion.div
              {...fadeRise(0.45)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#projects"
                onClick={handleViewProjects}
                strength={0.28}
                maxOffset={10}
                hoverScale={1.02}
                className="inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[14px] bg-accent px-6 text-[16px] font-semibold text-accent-ink transition-[filter] duration-200 hover:brightness-105"
              >
                {({ isHovered }) => (
                  <>
                    <span>View Projects</span>
                    <motion.svg
                      width="17"
                      height="17"
                      viewBox="0 0 16 16"
                      fill="none"
                      aria-hidden="true"
                      animate={{
                        x: isHovered && canHover && !prefersReducedMotion ? 4 : 0,
                      }}
                      transition={{ duration: 0.25, ease: EASE }}
                    >
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  </>
                )}
              </MagneticButton>

              <MagneticButton
                href={content.resumeUrl}
                download
                strength={0.14}
                maxOffset={5}
                hoverScale={1.02}
                className="glass-surface inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[14px] px-6 text-[16px] font-medium text-text-primary transition-colors duration-200 hover:border-white/[0.16] hover:bg-white/[0.055]"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="text-accent"
                >
                  <path
                    d="M8 2.5V10.5M8 10.5L5 7.5M8 10.5L11 7.5M3 13H13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Download Resume</span>
              </MagneticButton>
            </motion.div>

            <motion.div {...fadeRise(0.54)} className="mt-7">
              <SocialLinks buttonSize="lg" />
            </motion.div>
          </div>

          <motion.div {...fadeRise(0.58)} className="hidden lg:block">
            <GlassCard className="p-7 xl:p-8">
              <div className="mb-5 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="relative inline-flex h-2 w-2 items-center justify-center"
                >
                  {!prefersReducedMotion && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-accent"
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
                      transition={{
                        duration: 1.8,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                    />
                  )}
                  <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[13px] uppercase tracking-[0.18em] text-accent">
                  {content.heroStatus.label}
                </span>
              </div>

              <dl className="divide-y divide-white/[0.06]">
                {content.heroStatus.rows.map((row) => (
                  <div
                    key={row.key}
                    className="py-4 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-mono text-[13px] text-text-muted shrink-0">
                      {row.key}
                    </dt>
                    <dd className="text-right text-[16px] leading-snug text-text-primary">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      {content.scrollCueLabel && (
        <motion.div
          {...fadeRise(0.7)}
          aria-hidden="true"
          className="hidden md:flex pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-2.5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-text-muted">
            {content.scrollCueLabel}
          </span>
          <span className="relative h-10 w-px overflow-hidden bg-white/15">
            <motion.span
              className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent"
              initial={{ y: -4, opacity: 0 }}
              animate={
                prefersReducedMotion
                  ? { y: 16, opacity: 0.7 }
                  : { y: [-4, 36], opacity: [0, 1, 1, 0] }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 1.8,
                      repeat: Infinity,
                      ease: EASE,
                    }
              }
            />
          </span>
        </motion.div>
      )}
    </section>
  );
}
