import { useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Cloud, Code2, Cpu, Network, Sparkles, Terminal } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { content } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '-80px' };
const TAB_SPRING = { type: 'spring', stiffness: 380, damping: 32 };

const SKILL_ICONS = {
  Network,
  Cloud,
  Terminal,
  Sparkles,
  Code2,
  Cpu,
};

export function Skills() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const categories = content.skills.categories ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef([]);

  const activeCategory = categories[activeIndex] ?? categories[0];

  const handleKeyDown = (event, index) => {
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % categories.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + categories.length) % categories.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = categories.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const pillContainerVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { staggerChildren: 0.05 },
    },
  };

  const pillItemVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : { duration: 0.4, ease: EASE },
    },
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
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
          <p className="section-label">{content.skills.label}</p>
          <h2 id="skills-heading" className="section-heading mt-3">
            {content.skills.title}
          </h2>
        </motion.div>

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
              : { duration: 0.6, delay: 0.08, ease: EASE }
          }
          className="section-content"
        >
          <LayoutGroup id="skills-tabs">
            <div className="w-full overflow-x-auto no-scrollbar snap-x snap-mandatory">
              <div
                role="tablist"
                aria-label="Skill categories"
                className="glass-surface inline-flex min-w-max items-center gap-1 rounded-full p-1.5"
              >
                {categories.map((category, index) => {
                  const isActive = index === activeIndex;
                  const Icon = SKILL_ICONS[category.icon] ?? Cpu;

                  return (
                    <button
                      key={category.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`skill-tab-${category.id}`}
                      aria-selected={isActive}
                      aria-controls="skills-tabpanel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveIndex(index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      className={`small-text relative snap-start inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full px-4 py-2 font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-white'
                          : 'text-text-muted hover:text-text-primary'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-tab"
                          aria-hidden="true"
                          transition={
                            prefersReducedMotion ? { duration: 0 } : TAB_SPRING
                          }
                          className="absolute inset-0 rounded-full border border-white/[0.08] bg-white/[0.08]"
                        />
                      )}
                      <Icon
                        className="relative z-10 h-4 w-4 shrink-0 text-accent"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="relative z-10">{category.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </LayoutGroup>

          {activeCategory && (
            <GlassCard
              role="tabpanel"
              id="skills-tabpanel"
              aria-labelledby={`skill-tab-${activeCategory.id}`}
              className="mt-6 min-h-[240px] sm:min-h-[220px] p-6 sm:p-9 flex flex-col justify-center"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeCategory.id}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                  }
                  animate={{ opacity: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, transition: { duration: 0.14 } }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.2,
                    ease: EASE,
                  }}
                  className="flex flex-col gap-6"
                >
                  {activeCategory.description && (
                    <p className="body-text">{activeCategory.description}</p>
                  )}

                  <motion.ul
                    variants={pillContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-wrap gap-3"
                  >
                    {activeCategory.items.map((skill) => (
                      <motion.li key={skill} variants={pillItemVariants}>
                        <span className="skill-pill small-text inline-flex items-center rounded-full px-4 py-2 font-medium">
                          {skill}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </AnimatePresence>
            </GlassCard>
          )}
        </motion.div>
      </div>
    </section>
  );
}
