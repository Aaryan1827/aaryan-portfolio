import { useCallback, useRef } from 'react';
import { useCanHover } from '../hooks/useCanHover';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function GlassCard({
  as: Component = 'div',
  hoverable = true,
  spotlight = true,
  className = '',
  children,
  onPointerMove,
  ref: externalRef,
  ...props
}) {
  const internalRef = useRef(null);
  const canHover = useCanHover();
  const prefersReducedMotion = usePrefersReducedMotion();

  const enableSpotlight = spotlight && canHover && !prefersReducedMotion;

  const setRefs = useCallback(
    (node) => {
      internalRef.current = node;
      if (typeof externalRef === 'function') {
        externalRef(node);
      } else if (externalRef) {
        externalRef.current = node;
      }
    },
    [externalRef]
  );

  const handlePointerMove = (event) => {
    if (enableSpotlight && event.pointerType !== 'touch' && internalRef.current) {
      const rect = internalRef.current.getBoundingClientRect();
      internalRef.current.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      internalRef.current.style.setProperty('--my', `${event.clientY - rect.top}px`);
    }
    onPointerMove?.(event);
  };

  const classes = [
    'glass-surface',
    hoverable ? 'glass-surface-interactive' : '',
    enableSpotlight ? 'glass-spotlight-host relative isolate' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component
      ref={setRefs}
      onPointerMove={handlePointerMove}
      className={classes}
      {...props}
    >
      {enableSpotlight && (
        <>
          <span
            aria-hidden="true"
            className="glass-spotlight-fill pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
          />
          <span
            aria-hidden="true"
            className="glass-spotlight-border pointer-events-none absolute -inset-px z-20 rounded-[inherit]"
          />
        </>
      )}
      {children}
    </Component>
  );
}
