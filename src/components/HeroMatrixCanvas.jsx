import React, { useEffect, useRef } from 'react';

export default function HeroMatrixCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const GRID_SPACING = 34;
    const MAGNET_RADIUS = 210;
    let cols = 0;
    let rows = 0;

    // Pointer state
    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      active: false
    };

    // Click ripples
    const ripples = [];

    // Subtle crimson data pulses traveling along grid lines
    const pulses = [];
    const MAX_PULSES = 7;

    const resizeCanvas = () => {
      if (!canvas) return;
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / GRID_SPACING) + 1;
      rows = Math.ceil(height / GRID_SPACING) + 1;
    };

    const spawnPulse = () => {
      if (cols < 2 || rows < 2) return;
      const horizontal = Math.random() > 0.45;
      if (horizontal) {
        const row = Math.floor(Math.random() * rows);
        const dir = Math.random() > 0.5 ? 1 : -1;
        pulses.push({
          horizontal: true,
          x: dir === 1 ? 0 : width,
          y: row * GRID_SPACING,
          dir,
          speed: 2.2 + Math.random() * 2.0,
          length: 55 + Math.random() * 65,
          alpha: 0.45 + Math.random() * 0.35
        });
      } else {
        const col = Math.floor(Math.random() * cols);
        const dir = Math.random() > 0.5 ? 1 : -1;
        pulses.push({
          horizontal: false,
          x: col * GRID_SPACING,
          y: dir === 1 ? 0 : height,
          dir,
          speed: 2.2 + Math.random() * 2.0,
          length: 55 + Math.random() * 65,
          alpha: 0.45 + Math.random() * 0.35
        });
      }
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = e.clientX - rect.left;
      pointer.targetY = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        pointer.targetX = e.touches[0].clientX - rect.left;
        pointer.targetY = e.touches[0].clientY - rect.top;
        pointer.active = true;
      }
    };

    const handleTouchEnd = () => {
      pointer.active = false;
    };

    const handleClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        maxRadius: 340,
        alpha: 0.85
      });
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('click', handleClick);

    resizeCanvas();
    for (let i = 0; i < 4; i++) spawnPulse();

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let isInView = true;
    let isTabVisible = !document.hidden;
    let animationFrameId = null;
    let time = 0;

    const render = (scheduleNext = true) => {
      if (!prefersReducedMotion) {
        time += 0.025;
      }

      // Smooth pointer interpolation
      if (pointer.active) {
        if (pointer.x < -1000) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * 0.16;
          pointer.y += (pointer.targetY - pointer.y) * 0.16;
        }
      } else {
        pointer.x += (-9999 - pointer.x) * 0.05;
        pointer.y += (-9999 - pointer.y) * 0.05;
      }

      // Clear background to pure Obsidian #080808
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, width, height);

      // Update & render subtle grid circuit pulses
      if (pulses.length < MAX_PULSES && Math.random() < 0.03) {
        spawnPulse();
      }

      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        if (p.horizontal) {
          p.x += p.dir * p.speed;
          const tailX = p.x - p.dir * p.length;
          const grad = ctx.createLinearGradient(tailX, p.y, p.x, p.y);
          grad.addColorStop(0, 'rgba(212, 21, 20, 0)');
          grad.addColorStop(1, `rgba(212, 21, 20, ${p.alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(tailX, p.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(212, 21, 20, ${p.alpha + 0.2})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          if ((p.dir === 1 && p.x - p.length > width) || (p.dir === -1 && p.x + p.length < 0)) {
            pulses.splice(i, 1);
          }
        } else {
          p.y += p.dir * p.speed;
          const tailY = p.y - p.dir * p.length;
          const grad = ctx.createLinearGradient(p.x, tailY, p.x, p.y);
          grad.addColorStop(0, 'rgba(212, 21, 20, 0)');
          grad.addColorStop(1, `rgba(212, 21, 20, ${p.alpha})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.x, tailY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(212, 21, 20, ${p.alpha + 0.2})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
          ctx.fill();

          if ((p.dir === 1 && p.y - p.length > height) || (p.dir === -1 && p.y + p.length < 0)) {
            pulses.splice(i, 1);
          }
        }
      }

      // Update click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 7.5;
        r.alpha *= 0.96;
        if (r.radius > r.maxRadius || r.alpha < 0.02) {
          ripples.splice(i, 1);
        }
      }

      // Render Magnetic Dot-Matrix & Circuit Net Links around cursor
      for (let r = 0; r < rows; r++) {
        const baseY = r * GRID_SPACING;
        for (let c = 0; c < cols; c++) {
          const baseX = c * GRID_SPACING;

          // Subtle ambient geometric wave breathing
          const wave = Math.sin(c * 0.28 + r * 0.22 + time) * 0.5 + 0.5;
          let dotRadius = 1.05 + wave * 0.35;
          let dotAlpha = 0.11 + wave * 0.07;
          let isCrimson = false;
          let drawX = baseX;
          let drawY = baseY;

          // Mouse proximity magnetic illumination & circuit net mesh
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < MAGNET_RADIUS) {
            const force = 1 - dist / MAGNET_RADIUS;
            const eased = force * force;

            // Subtle magnetic pull toward cursor
            drawX += dx * eased * 0.15;
            drawY += dy * eased * 0.15;

            dotRadius += eased * 1.75;
            dotAlpha = Math.min(0.95, dotAlpha + eased * 0.82);

            if (force > 0.40) {
              isCrimson = true;
            }

            // Sleek architectural PCB/grid net lines connecting dots around cursor
            if (force > 0.18) {
              ctx.strokeStyle = isCrimson
                ? `rgba(212, 21, 20, ${eased * 0.52})`
                : `rgba(161, 161, 170, ${eased * 0.26})`;
              ctx.lineWidth = 0.9;

              if (c + 1 < cols) {
                ctx.beginPath();
                ctx.moveTo(drawX, drawY);
                ctx.lineTo(baseX + GRID_SPACING, baseY);
                ctx.stroke();
              }
              if (r + 1 < rows) {
                ctx.beginPath();
                ctx.moveTo(drawX, drawY);
                ctx.lineTo(baseX, baseY + GRID_SPACING);
                ctx.stroke();
              }
            }
          }

          // Click ripple illumination
          for (let k = 0; k < ripples.length; k++) {
            const rip = ripples[k];
            const rDist = Math.abs(Math.hypot(rip.x - baseX, rip.y - baseY) - rip.radius);
            if (rDist < 28) {
              const rForce = (1 - rDist / 28) * rip.alpha;
              dotRadius += rForce * 1.8;
              dotAlpha = Math.min(1, dotAlpha + rForce * 0.85);
              isCrimson = true;
            }
          }

          ctx.fillStyle = isCrimson
            ? `rgba(212, 21, 20, ${dotAlpha})`
            : `rgba(229, 229, 229, ${dotAlpha})`;

          ctx.beginPath();
          ctx.arc(drawX, drawY, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (scheduleNext && !prefersReducedMotion && isInView && isTabVisible) {
        animationFrameId = requestAnimationFrame(() => render(true));
      } else {
        animationFrameId = null;
      }
    };

    const syncAnimationState = () => {
      if (prefersReducedMotion) return;
      if (isInView && isTabVisible) {
        if (!animationFrameId) {
          animationFrameId = requestAnimationFrame(() => render(true));
        }
      } else if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncAnimationState();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isInView = entry.isIntersecting;
          }
          syncAnimationState();
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas.parentElement || canvas);
    }

    if (prefersReducedMotion) {
      render(false);
    } else {
      syncAnimationState();
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas
        id="nothing-grid-canvas"
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
}
