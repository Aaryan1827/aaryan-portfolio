import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { content } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: '-80px' };

function ProjectCard({ project }) {
  const liveUrl = project.links?.live?.trim();
  const githubUrl = project.links?.github?.trim();

  return (
    <GlassCard className="p-6 sm:p-8 flex flex-col justify-between gap-6 w-full">
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="small-text font-mono uppercase tracking-[0.14em] text-text-muted">
            {project.label}
          </span>

          {project.highlight && (
            <span className="small-text inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.08] px-3 py-1 font-mono text-accent">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{project.highlight}</span>
            </span>
          )}
        </div>

        <h3 className="card-title">{project.title}</h3>

        <p className="body-text">{project.description}</p>

        <ul className="flex flex-wrap gap-2 pt-1">
          {project.chips.map((chip) => (
            <li
              key={chip}
              className="small-text rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1 font-medium text-text-muted"
            >
              {chip}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 flex flex-col gap-5">
        {(liveUrl || githubUrl) && (
          <div className="flex flex-wrap items-center gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="small-text inline-flex items-center gap-1.5 rounded-[12px] bg-accent px-4 py-2 font-semibold text-accent-ink transition-all duration-200 hover:brightness-105 hover:-translate-y-0.5"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface glass-surface-interactive small-text inline-flex items-center gap-1.5 rounded-[12px] px-4 py-2 font-medium text-text-primary"
              >
                <Github className="h-4 w-4 text-accent" strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
          </div>
        )}

        {project.status && (
          <div className="small-text border-t border-white/[0.06] pt-4 flex items-center gap-2 font-mono text-text-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent/70" />
            <span>{project.status}</span>
          </div>
        )}
      </div>
    </GlassCard>
  );
}

export function Projects() {
  const prefersReducedMotion = usePrefersReducedMotion();

  const containerVariants = {
    hidden: { opacity: prefersReducedMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            staggerChildren: 0.08,
          },
    },
  };

  const cardVariants = {
    hidden: prefersReducedMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: prefersReducedMotion
        ? { duration: 0 }
        : {
            duration: 0.6,
            ease: EASE,
          },
    },
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
          <p className="section-label">{content.projects.label}</p>
          <h2 id="projects-heading" className="section-heading mt-3">
            {content.projects.title}
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="section-content grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {content.projects.items.map((project) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              className="flex"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
