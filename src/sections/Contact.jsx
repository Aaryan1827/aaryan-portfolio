import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, Phone } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { MagneticButton } from '../components/MagneticButton';
import { SocialLinks } from '../components/SocialLinks';
import { content } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '-80px' };

function CopyButton({ value, label, copiedLabel, prefersReducedMotion }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="glass-surface glass-surface-interactive small-text relative z-10 inline-flex min-w-[104px] items-center justify-center gap-2 rounded-[12px] px-4 py-2.5 font-medium text-text-primary"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: EASE,
            }}
            className="inline-flex items-center gap-1.5 text-accent"
          >
            <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            <span>{copiedLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.18,
              ease: EASE,
            }}
            className="inline-flex items-center gap-1.5"
          >
            <Copy className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export function Contact() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const email = content.contact.email?.trim() || '';
  const phone = content.contact.phone?.trim() || '';
  const phoneRaw = content.contact.phoneRaw?.trim() || phone.replace(/\s+/g, '');

  const reveal = (delay = 0) => ({
    initial: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.6, delay, ease: EASE },
  });

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell"
    >
      <div className="section-inner">
        <motion.div {...reveal(0)} className="mx-auto max-w-2xl text-center">
          {content.contact.label && (
            <p className="section-label">{content.contact.label}</p>
          )}
          {content.contact.title && (
            <h2 id="contact-heading" className="section-heading mt-3">
              {content.contact.title}
            </h2>
          )}
          {content.contact.subtitle && (
            <p className="body-text mt-4">{content.contact.subtitle}</p>
          )}
        </motion.div>

        <motion.div {...reveal(0.08)} className="section-content mx-auto max-w-3xl">
          <GlassCard className="p-6 sm:p-10 flex flex-col divide-y divide-white/[0.08]">
            {email && (
              <div className="pb-6 sm:pb-7 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <p className="card-title break-all">{email}</p>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <CopyButton
                    value={email}
                    label={content.contact.copyLabel}
                    copiedLabel={content.contact.copiedLabel}
                    prefersReducedMotion={prefersReducedMotion}
                  />

                  <MagneticButton
                    href={`mailto:${email}`}
                    strength={0.18}
                    maxOffset={6}
                    hoverScale={1.02}
                    className="small-text inline-flex items-center justify-center gap-2 rounded-[12px] bg-accent px-5 py-2.5 font-semibold text-accent-ink transition-[filter] duration-200 hover:brightness-105"
                  >
                    <Mail className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
                    <span>{content.contact.sendEmailLabel}</span>
                  </MagneticButton>
                </div>
              </div>
            )}

            {phone && (
              <div
                className={`${
                  email ? 'py-6 sm:py-7' : 'pb-6 sm:pb-7'
                } flex flex-col md:flex-row md:items-center md:justify-between gap-4`}
              >
                <p className="card-title">{phone}</p>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <CopyButton
                    value={phone}
                    label={content.contact.copyLabel}
                    copiedLabel={content.contact.copiedLabel}
                    prefersReducedMotion={prefersReducedMotion}
                  />

                  <MagneticButton
                    href={`tel:${phoneRaw}`}
                    strength={0.18}
                    maxOffset={6}
                    hoverScale={1.02}
                    className="glass-surface small-text inline-flex items-center justify-center gap-2 rounded-[12px] px-5 py-2.5 font-medium text-text-primary transition-colors duration-200 hover:border-white/[0.16] hover:bg-white/[0.055]"
                  >
                    <Phone className="h-4 w-4 text-accent" strokeWidth={1.85} aria-hidden="true" />
                    <span>{content.contact.callLabel}</span>
                  </MagneticButton>
                </div>
              </div>
            )}

            <div className="pt-6 sm:pt-7 flex flex-col items-center text-center gap-5">
              <SocialLinks />

              {content.contact.note && (
                <p className="small-text font-mono text-text-muted">
                  {content.contact.note}
                </p>
              )}
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
