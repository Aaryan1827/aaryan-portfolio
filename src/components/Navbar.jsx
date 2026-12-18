import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { content } from '../data/content';
import { useCanHover } from '../hooks/useCanHover';
import { useLenis } from '../hooks/useLenis';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useScrollDirection } from '../hooks/useScrollDirection';
import { GlassCard } from './GlassCard';

const EASE = [0.22, 1, 0.36, 1];
const PILL_SPRING = { type: 'spring', stiffness: 380, damping: 32 };

function NavPill({ prefersReducedMotion }) {
  return (
    <motion.span
      layoutId="nav-pill"
      aria-hidden="true"
      transition={prefersReducedMotion ? { duration: 0 } : PILL_SPRING}
      className="absolute inset-0 rounded-full border border-white/[0.06] bg-white/[0.08]"
    />
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const manualLockUntilRef = useRef(0);

  const { isVisible, isScrolled } = useScrollDirection();
  const prefersReducedMotion = usePrefersReducedMotion();
  const canHover = useCanHover();
  const { scrollToTarget } = useLenis();

  const shouldShow = isVisible || mobileOpen;
  const pillTargetId = hoveredId ?? activeId;

  useEffect(() => {
    const sectionIds = content.nav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    let rafId = 0;

    const evaluateActiveSection = () => {
      rafId = 0;
      if (Date.now() < manualLockUntilRef.current) return;

      const viewportHeight = window.innerHeight;
      const upperMiddleY = viewportHeight * 0.35;
      const firstSection = elements[0];

      // At the top of the page (hero), show no active pill.
      if (firstSection && firstSection.getBoundingClientRect().top > viewportHeight * 0.62) {
        setActiveId(null);
        return;
      }

      // At the bottom of the page, ensure the final section (contact) activates.
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 16
      ) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let bestId = null;
      let bestScore = Infinity;

      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 80 || rect.top > viewportHeight * 0.8) {
          continue;
        }

        const containsTarget = rect.top <= upperMiddleY && rect.bottom >= upperMiddleY;
        const distance = containsTarget
          ? 0
          : Math.min(
              Math.abs(rect.top - upperMiddleY),
              Math.abs(rect.bottom - upperMiddleY)
            );

        if (distance < bestScore) {
          bestScore = distance;
          bestId = el.id;
        }
      }

      setActiveId(bestId);
    };

    const scheduleEval = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(evaluateActiveSection);
      }
    };

    const observer = new IntersectionObserver(scheduleEval, {
      threshold: [0, 0.15, 0.4, 0.7],
    });

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener('scroll', scheduleEval, { passive: true });
    window.addEventListener('resize', scheduleEval);
    evaluateActiveSection();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', scheduleEval);
      window.removeEventListener('resize', scheduleEval);
    };
  }, []);

  const handleNavClick = (event, targetId) => {
    event.preventDefault();
    setMobileOpen(false);
    setHoveredId(null);

    manualLockUntilRef.current = Date.now() + 950;

    if (targetId === 'top') {
      setActiveId(null);
      scrollToTarget(0, { offset: 0 });
      return;
    }

    setActiveId(targetId);
    scrollToTarget(`#${targetId}`, { offset: -96 });
  };

  return (
    <motion.header
      initial={false}
      animate={
        shouldShow
          ? { y: 0, opacity: 1 }
          : { y: prefersReducedMotion ? 0 : -88, opacity: 0 }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.28,
        ease: EASE,
      }}
      style={{ pointerEvents: shouldShow ? 'auto' : 'none' }}
      className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-[1200px]">
        <GlassCard
          as="nav"
          hoverable={false}
          spotlight={false}
          aria-label="Primary navigation"
          className={`flex items-center justify-between px-4 py-2.5 sm:px-5 transition-colors duration-200 rounded-full ${
            isScrolled ? 'border-white/12 bg-white/[0.05]' : ''
          }`}
        >
          <a
            href="#top"
            onClick={(e) => handleNavClick(e, 'top')}
            className="flex items-center gap-2.5 pl-1 text-sm font-medium tracking-tight text-text-primary hover:text-accent transition-colors"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent shrink-0"
            />
            <span className="font-heading font-semibold tracking-tight truncate max-w-[200px] sm:max-w-none">
              {content.name}
            </span>
          </a>

          <LayoutGroup id="primary-navbar">
            <ul
              onMouseLeave={() => setHoveredId(null)}
              className="hidden md:flex items-center gap-1"
            >
              {content.nav.map((item) => {
                const isPillTarget = pillTargetId === item.id;
                const isActive = activeId === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      onMouseEnter={() => {
                        if (canHover) setHoveredId(item.id);
                      }}
                      className={`relative inline-flex items-center px-3.5 py-1.5 text-sm rounded-full transition-colors duration-200 ${
                        isPillTarget || isActive
                          ? 'text-text-primary'
                          : 'text-text-muted hover:text-text-primary'
                      }`}
                    >
                      {isPillTarget && (
                        <NavPill prefersReducedMotion={prefersReducedMotion} />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-text-muted hover:text-text-primary hover:bg-white/[0.06] transition-colors"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              {mobileOpen ? (
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M3.5 6H16.5M3.5 10H16.5M3.5 14H16.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </GlassCard>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EASE }}
              className="mt-2 md:hidden"
            >
              <GlassCard hoverable={false} spotlight={false} className="p-3">
                <ul className="flex flex-col gap-1">
                  {content.nav.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.id)}
                          className={`block rounded-xl px-3 py-2.5 text-sm transition-colors ${
                            isActive
                              ? 'bg-white/[0.08] text-text-primary'
                              : 'text-text-muted hover:text-accent hover:bg-white/[0.04]'
                          }`}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
