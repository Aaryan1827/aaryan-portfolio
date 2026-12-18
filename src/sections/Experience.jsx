import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Medal, Mic, Trophy } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { content } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '-80px' };

const ACHIEVEMENT_ICONS = {
  Trophy,
  Mic,
  Medal,
};

function TimelineDot({ progress, threshold, prefersReducedMotion, dotRef }) {
  const start = Math.max(0, threshold - 0.05);
  const end = Math.min(1, threshold + 0.02);

  const fillScale = useTransform(progress, [start, end], [0, 1]);
  const fillOpacity = useTransform(progress, [start, end], [0, 1]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -left-4 top-[34px] sm:top-[38px] -translate-y-1/2 flex items-center"
    >
      <span className="h-px w-4 bg-white/10" />

      <span
        ref={dotRef}
        className="absolute left-0 -translate-x-1/2 z-10 flex h-3 w-3 items-center justify-center rounded-full border border-white/30 bg-bg-base"
      >
        <motion.span
          style={
            prefersReducedMotion
              ? { scale: 1, opacity: 1 }
              : { scale: fillScale, opacity: fillOpacity }
          }
          className="h-full w-full rounded-full bg-accent"
        />
      </span>
    </div>
  );
}

function PursuingBadge({ label, prefersReducedMotion }) {
  return (
    <span className="small-text inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(127,209,199,0.25)] bg-[rgba(127,209,199,0.10)] px-3 py-0.5 font-mono text-accent">
      <span
        aria-hidden="true"
        className="relative inline-flex h-1.5 w-1.5 items-center justify-center"
      >
        {!prefersReducedMotion && (
          <motion.span
            className="absolute inset-0 rounded-full border border-accent"
            initial={{ scale: 1, opacity: 0.55 }}
            animate={{ scale: [1, 2], opacity: [0.55, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeOut',
            }}
          />
        )}
        <span className="relative h-1.5 w-1.5 rounded-full bg-accent" />
      </span>
      <span>{label}</span>
    </span>
  );
}

export function Experience() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const timelineRef = useRef(null);
  const lineRef = useRef(null);
  const dotRefs = useRef([]);

  const items = content.experience.items ?? [];
  const [thresholds, setThresholds] = useState(() =>
    items.map((_, index) =>
      items.length <= 1 ? 0.1 : 0.05 + (index / (items.length - 1)) * 0.7
    )
  );

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 68%'],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const measureDots = () => {
      const lineEl = lineRef.current;
      if (!lineEl) return;

      const lineRect = lineEl.getBoundingClientRect();
      if (lineRect.height <= 0) return;

      const measured = items.map((_, index) => {
        const dotEl = dotRefs.current[index];
        if (!dotEl) return 0.1;
        const dotRect = dotEl.getBoundingClientRect();
        const centerOffset = dotRect.top + dotRect.height / 2 - lineRect.top;
        return Math.max(0.02, Math.min(0.98, centerOffset / lineRect.height));
      });

      setThresholds(measured);
    };

    measureDots();
    window.addEventListener('resize', measureDots);
    return () => window.removeEventListener('resize', measureDots);
  }, [items.length]);

  const cardVariants = {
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

  const achievementsContainerVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.08 },
    },
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-shell"
    >
      <div className="section-inner">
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
        >
          {content.experience.label && (
            <p className="section-label">{content.experience.label}</p>
          )}
          <h2 id="experience-heading" className="section-heading mt-3">
            {content.experience.title}
          </h2>
        </motion.div>

        <div ref={timelineRef} className="section-content relative pl-[22px] sm:pl-9">
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-[6px] sm:left-5 top-[34px] sm:top-[38px] bottom-8 w-[1.5px] -translate-x-1/2 bg-white/[0.08]"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineProgress,
              transformOrigin: 'top',
            }}
            className="absolute left-[6px] sm:left-5 top-[34px] sm:top-[38px] bottom-8 w-[1.5px] -translate-x-1/2 bg-accent/70"
          />

          <div className="flex flex-col gap-6">
            {items.map((item, index) => {
              const isPursuing = item.dates?.trim().toLowerCase() === 'pursuing';

              return (
                <div key={`${item.title}-${index}`} className="relative">
                  <TimelineDot
                    progress={lineProgress}
                    threshold={thresholds[index] ?? 0.5}
                    prefersReducedMotion={prefersReducedMotion}
                    dotRef={(el) => {
                      dotRefs.current[index] = el;
                    }}
                  />

                  <motion.div
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT}
                  >
                    <GlassCard className="p-6 sm:p-7 flex flex-col gap-3">
                      {(item.type || item.dates) && (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          {item.type && (
                            <span className="small-text font-mono uppercase tracking-[0.14em] text-accent">
                              {item.type}
                            </span>
                          )}
                          {item.dates &&
                            (isPursuing ? (
                              <PursuingBadge
                                label={item.dates}
                                prefersReducedMotion={prefersReducedMotion}
                              />
                            ) : (
                              <span className="small-text font-mono text-text-muted sm:text-right">
                                {item.dates}
                              </span>
                            ))}
                        </div>
                      )}

                      {item.title && <h3 className="card-title">{item.title}</h3>}

                      {item.org && (
                        <p className="small-text font-medium text-text-primary/85">
                          {item.org}
                        </p>
                      )}

                      {item.description && (
                        <p className="body-text">{item.description}</p>
                      )}

                      {item.chips?.length > 0 && (
                        <ul className="flex flex-wrap gap-2 pt-1">
                          {item.chips.map((chip) => (
                            <li
                              key={chip}
                              className="small-text rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1 font-medium text-text-muted"
                            >
                              {chip}
                            </li>
                          ))}
                        </ul>
                      )}
                    </GlassCard>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {content.achievements?.items?.length > 0 && (
          <div className="mt-16 sm:mt-20">
            <motion.h3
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
              className="card-title"
            >
              {content.achievements.title}
            </motion.h3>

            <motion.div
              variants={achievementsContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5"
            >
              {content.achievements.items.map((achievement) => {
                const Icon = ACHIEVEMENT_ICONS[achievement.icon] ?? Trophy;

                return (
                  <motion.div
                    key={achievement.title}
                    variants={cardVariants}
                    className="flex"
                  >
                    <GlassCard className="p-6 flex flex-col gap-4 w-full">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04] text-accent">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-2">
                        {achievement.title && (
                          <h4 className="card-title">{achievement.title}</h4>
                        )}
                        {achievement.detail && (
                          <p className="body-text">{achievement.detail}</p>
                        )}
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
