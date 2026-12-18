import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCanHover } from '../hooks/useCanHover';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const SPRING_CONFIG = { stiffness: 220, damping: 18, mass: 0.4 };
const EASE = [0.22, 1, 0.36, 1];

export function MagneticButton({
  as,
  href,
  strength = 0.28,
  maxOffset = 10,
  hoverScale = 1.02,
  className = '',
  children,
  onPointerEnter,
  onPointerLeave,
  ...props
}) {
  const buttonRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const canHover = useCanHover();
  const prefersReducedMotion = usePrefersReducedMotion();

  const isMagnetic = canHover && !prefersReducedMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  const Tag = as || (href ? 'a' : 'button');
  const MotionTag = Tag === 'button' ? motion.button : motion.a;

  const handlePointerMove = (event) => {
    if (!isMagnetic || event.pointerType === 'touch' || !buttonRef.current) {
      return;
    }

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    let offsetX = (event.clientX - centerX) * strength;
    let offsetY = (event.clientY - centerY) * strength;

    const distance = Math.hypot(offsetX, offsetY);
    if (distance > maxOffset) {
      const ratio = maxOffset / distance;
      offsetX *= ratio;
      offsetY *= ratio;
    }

    rawX.set(offsetX);
    rawY.set(offsetY);
  };

  const handleWrapperEnter = (event) => {
    if (!isMagnetic || event.pointerType === 'touch') return;
    setIsHovered(true);
    onPointerEnter?.(event);
  };

  const handleWrapperLeave = (event) => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
    onPointerLeave?.(event);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerEnter={handleWrapperEnter}
      onPointerLeave={handleWrapperLeave}
      className={`relative inline-flex p-6 -m-6 ${isHovered ? 'z-20' : 'z-0'}`}
    >
      <MotionTag
        ref={buttonRef}
        href={href}
        style={isMagnetic ? { x, y } : undefined}
        whileHover={isMagnetic ? { scale: hoverScale } : undefined}
        transition={{ duration: 0.25, ease: EASE }}
        className={className}
        {...props}
      >
        {typeof children === 'function' ? children({ isHovered }) : children}
      </MotionTag>
    </div>
  );
}
