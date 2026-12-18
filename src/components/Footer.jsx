import { ArrowUp } from 'lucide-react';
import { content } from '../data/content';
import { useLenis } from '../hooks/useLenis';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const { scrollToTarget } = useLenis();

  const handleBackToTop = (event) => {
    event.preventDefault();
    scrollToTarget(0, { offset: 0 });
  };

  return (
    <footer className="px-4 sm:px-6 pb-12 pt-6">
      <div className="mx-auto max-w-[1200px] border-t border-white/[0.08] pt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1.5 text-center sm:text-left">
          {content.footer.copyright && (
            <p className="small-text font-mono text-text-muted">
              {content.footer.copyright}
            </p>
          )}
          {content.footer.builtWith && (
            <p className="small-text font-mono text-text-muted/75">
              {content.footer.builtWith}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
          <SocialLinks />
          {content.footer.backToTopLabel && (
            <a
              href="#top"
              onClick={handleBackToTop}
              className="small-text inline-flex items-center gap-1.5 font-mono text-text-muted hover:text-accent transition-colors duration-200"
            >
              <span>{content.footer.backToTopLabel}</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
