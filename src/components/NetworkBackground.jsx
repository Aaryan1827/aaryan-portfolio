import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const ACCENT_RGB = '127, 209, 199';
const NODE_RGB = '232, 236, 241';
const EDGE_MARGIN = 24;
const MAX_PACKETS = 4;

function getNodeCount(width, height) {
  const area = width * height;
  const minNodes = width < 640 ? 22 : 30;
  return Math.max(minNodes, Math.min(76, Math.round(area / 21000)));
}

function getConnectionDistance(width) {
  return width < 640 ? 125 : 165;
}

function createNode(width, height) {
  const angle = Math.random() * Math.PI * 2;
  const speed = 10 + Math.random() * 14;
  const vx = Math.cos(angle) * speed;
  const vy = Math.sin(angle) * speed;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx,
    vy,
    baseVx: vx,
    baseVy: vy,
    radius: 1.3 + Math.random() * 0.9,
    opacity: 0.46 + Math.random() * 0.1,
  };
}

function getLineAlpha(dist, maxDist) {
  const ratio = dist / maxDist;
  const baseAlpha = 0.12 + (1 - ratio) * 0.12;
  // Softly taper only in the outer 12% of the threshold so edges remain 0.12-0.18 near threshold.
  if (ratio > 0.88) {
    return baseAlpha * ((1 - ratio) / 0.12);
  }
  return baseAlpha;
}

export function NetworkBackground() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let maxDist = getConnectionDistance(width);
    let nodes = Array.from({ length: getNodeCount(width, height) }, () =>
      createNode(width, height)
    );
    let packets = [];
    let rafId = null;
    let lastTime = 0;
    let nextPacketTimer = 0.25;

    const mouse = {
      x: 0,
      y: 0,
      active: false,
      radius: 175,
    };

    const configureCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      maxDist = getConnectionDistance(width);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const syncNodeCount = () => {
      const target = getNodeCount(width, height);
      if (nodes.length < target) {
        const extra = target - nodes.length;
        for (let i = 0; i < extra; i += 1) {
          nodes.push(createNode(width, height));
        }
      } else if (nodes.length > target) {
        nodes.length = target;
        packets = packets.filter((p) => p.a < target && p.b < target);
      }
    };

    const drawFrame = (dt, animate) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];

          if (mouse.active) {
            const dx = mouse.x - n.x;
            const dy = mouse.y - n.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 784 && distSq < mouse.radius * mouse.radius) {
              const dist = Math.sqrt(distSq);
              const pull = (1 - dist / mouse.radius) * 18 * dt;
              n.vx += (dx / dist) * pull;
              n.vy += (dy / dist) * pull;
            }
          }

          const relax = Math.min(1, dt * 1.4);
          n.vx += (n.baseVx - n.vx) * relax;
          n.vy += (n.baseVy - n.vy) * relax;

          n.x += n.vx * dt;
          n.y += n.vy * dt;

          if (n.x < -EDGE_MARGIN) n.x = width + EDGE_MARGIN;
          else if (n.x > width + EDGE_MARGIN) n.x = -EDGE_MARGIN;

          if (n.y < -EDGE_MARGIN) n.y = height + EDGE_MARGIN;
          else if (n.y > height + EDGE_MARGIN) n.y = -EDGE_MARGIN;
        }
      }

      const maxDistSq = maxDist * maxDist;
      const connectedPairs = [];

      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = getLineAlpha(dist, maxDist);

            ctx.strokeStyle = `rgba(${NODE_RGB}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (animate) {
              connectedPairs.push([i, j]);
            }
          }
        }
      }

      if (animate && mouse.active) {
        const mouseRadiusSq = mouse.radius * mouse.radius;
        ctx.lineWidth = 1;
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseRadiusSq) {
            const dist = Math.sqrt(distSq);
            const alpha = getLineAlpha(dist, mouse.radius) * 1.15;
            ctx.strokeStyle = `rgba(${ACCENT_RGB}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      if (animate) {
        nextPacketTimer -= dt;
        if (nextPacketTimer <= 0 && connectedPairs.length > 0 && packets.length < MAX_PACKETS) {
          const [i, j] = connectedPairs[Math.floor(Math.random() * connectedPairs.length)];
          const reverse = Math.random() > 0.5;
          packets.push({
            a: reverse ? j : i,
            b: reverse ? i : j,
            progress: 0,
            speed: 0.65 + Math.random() * 0.35,
          });
          nextPacketTimer = 1.0 + Math.random() * 0.9;
        } else if (nextPacketTimer <= 0) {
          nextPacketTimer = 0.8 + Math.random() * 0.8;
        }

        for (let p = packets.length - 1; p >= 0; p -= 1) {
          const packet = packets[p];
          const nodeA = nodes[packet.a];
          const nodeB = nodes[packet.b];

          if (!nodeA || !nodeB) {
            packets.splice(p, 1);
            continue;
          }

          const dx = nodeB.x - nodeA.x;
          const dy = nodeB.y - nodeA.y;
          const dist = Math.hypot(dx, dy);

          if (dist > maxDist * 1.15) {
            packets.splice(p, 1);
            continue;
          }

          packet.progress += packet.speed * dt;
          if (packet.progress >= 1) {
            packets.splice(p, 1);
            continue;
          }

          const px = nodeA.x + dx * packet.progress;
          const py = nodeA.y + dy * packet.progress;
          const tailStart = Math.max(0, packet.progress - 0.16);
          const tx = nodeA.x + dx * tailStart;
          const ty = nodeA.y + dy * tailStart;
          const fade = Math.sin(packet.progress * Math.PI);

          ctx.lineWidth = 1.4;
          ctx.strokeStyle = `rgba(${ACCENT_RGB}, ${(0.48 * fade).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = `rgba(${ACCENT_RGB}, ${(0.88 * fade + 0.12).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        ctx.fillStyle = `rgba(${NODE_RGB}, ${n.opacity.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (timestamp) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      if (!lastTime) {
        lastTime = timestamp;
      }

      const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      drawFrame(dt, true);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || rafId !== null) return;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    };

    const handleResize = () => {
      configureCanvas();
      syncNodeCount();
      if (prefersReducedMotion) {
        drawFrame(0, false);
      }
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (!prefersReducedMotion) {
        startLoop();
      }
    };

    configureCanvas();

    if (prefersReducedMotion) {
      drawFrame(0, false);
    } else {
      startLoop();
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      document.addEventListener('mouseleave', handleMouseLeave);
      document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    window.addEventListener('resize', handleResize);

    return () => {
      stopLoop();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none select-none"
    />
  );
}
