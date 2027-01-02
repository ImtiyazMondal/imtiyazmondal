import { useEffect, useRef } from 'react';

const DEPTH = 1100;
const BASE_SPEED = 1.6;

function createStar(width, height, randomZ = true) {
  const spreadX = width * 1.15;
  const spreadY = height * 1.15;
  const z = randomZ ? Math.random() * DEPTH : DEPTH;
  return {
    x: (Math.random() - 0.5) * spreadX * 2,
    y: (Math.random() - 0.5) * spreadY * 2,
    z,
    prevZ: z,
    size: 0.7 + Math.random() * 1.45,
    tone: Math.random() < 0.72 ? 'white' : Math.random() < 0.65 ? 'indigo' : 'slate'
  };
}

function AmbientBackground({
  darkMode,
  particlesEnabled = true,
  burstSignal = 0,
  cursorAuraRef = null,
  cursorEnabled = false,
  cursorVisible = false
}) {
  const canvasRef = useRef(null);
  const darkModeRef = useRef(darkMode);
  const activeRef = useRef(particlesEnabled);
  const warpBoostRef = useRef(0);

  useEffect(() => {
    darkModeRef.current = darkMode;
  }, [darkMode]);

  useEffect(() => {
    activeRef.current = particlesEnabled;
  }, [particlesEnabled]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let meteors = [];
    let rafId = null;

    // Cursor steering shifts the vanishing point smoothly
    let vanish = { x: width * 0.5, y: height * 0.5, targetX: width * 0.5, targetY: height * 0.5 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(260, Math.max(120, Math.round((width * height) / 7200)));
      stars = Array.from({ length: count }, () => createStar(width, height, true));
      vanish.targetX = width * 0.5;
      vanish.targetY = height * 0.5;
    };

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.9;
      const startY = -30;
      const angle = Math.PI * (0.18 + Math.random() * 0.14);
      const speed = 11 + Math.random() * 7;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 85 + Math.random() * 90,
        life: 1,
        decay: 0.014 + Math.random() * 0.01
      });
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = darkModeRef.current;

      // Smooth vanishing point steering
      vanish.x += (vanish.targetX - vanish.x) * 0.045;
      vanish.y += (vanish.targetY - vanish.y) * 0.045;

      // Decay click hyperjump boost
      warpBoostRef.current *= 0.935;
      if (warpBoostRef.current < 0.05) warpBoostRef.current = 0;

      const isMoving = !prefersReduced && activeRef.current;
      const currentSpeed = isMoving ? BASE_SPEED + warpBoostRef.current : 0;
      const streakFactor = Math.min(1, Math.max(0, (currentSpeed - BASE_SPEED) / 14));
      const fov = Math.min(width, height) * 0.72;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.prevZ = s.z;

        if (isMoving) {
          s.z -= currentSpeed;
          if (s.z <= 12) {
            stars[i] = createStar(width, height, false);
            continue;
          }
        }

        const sx = vanish.x + (s.x / s.z) * fov;
        const sy = vanish.y + (s.y / s.z) * fov;

        if (sx < -60 || sx > width + 60 || sy < -60 || sy > height + 60) {
          if (isMoving) {
            stars[i] = createStar(width, height, false);
          }
          continue;
        }

        const depthRatio = 1 - s.z / DEPTH;
        const alpha = Math.min(0.95, 0.08 + depthRatio * depthRatio * 0.92);
        const radius = s.size * (0.45 + depthRatio * 1.35);

        let rgb = [226, 232, 240];
        if (isDark) {
          if (s.tone === 'indigo') rgb = [165, 160, 255];
          else if (s.tone === 'slate') rgb = [148, 163, 184];
        } else {
          if (s.tone === 'indigo') rgb = [67, 56, 202];
          else rgb = [30, 41, 59];
        }

        // Previous projected position for sleek warp streaks during scroll or click surge
        const trailZ = Math.min(DEPTH, s.prevZ + currentSpeed * (1.2 + streakFactor * 2.8));
        const px = vanish.x + (s.x / trailZ) * fov;
        const py = vanish.y + (s.y / trailZ) * fov;

        if (streakFactor > 0.04 || depthRatio > 0.6) {
          const lineAlpha = alpha * (0.28 + streakFactor * 0.62);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${lineAlpha})`;
          ctx.lineWidth = Math.max(0.6, radius * (0.55 + streakFactor * 0.45));
          ctx.stroke();
        }

        // Crisp star point
        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${isDark ? alpha : alpha * 0.55})`;
        ctx.fill();
      }

      // Rare silent diagonal shooting meteors
      if (isMoving && meteors.length < 2 && Math.random() < 0.0045) {
        spawnMeteor();
      }

      for (let i = meteors.length - 1; i >= 0; i -= 1) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= m.decay;
        if (m.life <= 0 || m.x > width + 120 || m.y > height + 120) {
          meteors.splice(i, 1);
          continue;
        }
        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.length;
        const tailY = m.y - (m.vy / mag) * m.length;
        const grad = ctx.createLinearGradient(tailX, tailY, m.x, m.y);
        grad.addColorStop(0, 'rgba(165, 160, 255, 0)');
        grad.addColorStop(
          1,
          isDark
            ? `rgba(226, 232, 240, ${m.life * 0.72})`
            : `rgba(30, 41, 59, ${m.life * 0.45})`
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(m.x, m.y);
        ctx.stroke();
      }
    };

    const loop = () => {
      drawFrame();
      rafId = window.requestAnimationFrame(loop);
    };

    const onMouseMove = (e) => {
      // Gently steer vanishing point opposite cursor for natural 3D parallax feel
      const offsetX = (e.clientX - width * 0.5) * 0.24;
      const offsetY = (e.clientY - height * 0.5) * 0.24;
      vanish.targetX = width * 0.5 - offsetX;
      vanish.targetY = height * 0.5 - offsetY;
    };

    const onMouseLeave = () => {
      vanish.targetX = width * 0.5;
      vanish.targetY = height * 0.5;
    };

    const onMouseDown = () => {
      if (prefersReduced || !activeRef.current) return;
      warpBoostRef.current = Math.min(24, warpBoostRef.current + 12);
    };

    const onDoubleClick = (e) => {
      if (prefersReduced || !activeRef.current) return;
      if (
        e.target instanceof Element &&
        e.target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }
      warpBoostRef.current = 32;
      spawnMeteor();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('dblclick', onDoubleClick, { passive: true });

    if (prefersReduced) {
      drawFrame();
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('dblclick', onDoubleClick);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Trigger dramatic warp jump whenever burstSignal increments
  useEffect(() => {
    if (burstSignal > 0) {
      warpBoostRef.current = 36;
    }
  }, [burstSignal]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 overflow-hidden z-0 transition-colors duration-500 ${
        darkMode ? 'bg-mesh-dark' : 'bg-mesh-light'
      }`}
      aria-hidden="true"
    >
      {/* Interactive 3D deep-space warp starfield canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle ambient cursor glow */}
      {cursorEnabled && (
        <div
          ref={cursorAuraRef}
          className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full transition-opacity duration-500"
          style={{
            opacity: cursorVisible ? 1 : 0,
            background: darkMode
              ? 'radial-gradient(circle, rgba(165, 160, 255, 0.08) 0%, rgba(15, 23, 42, 0.04) 40%, transparent 70%)'
              : 'radial-gradient(circle, rgba(51, 65, 85, 0.07) 0%, transparent 65%)'
          }}
        />
      )}

      {/* Subtle film grain to keep blacks silky */}
      <div
        className={`absolute inset-0 bg-noise-overlay ${
          darkMode ? 'opacity-[0.036]' : 'opacity-[0.022]'
        }`}
      />

      {/* Deep outer-space edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: darkMode
            ? 'radial-gradient(ellipse 84% 80% at 50% 48%, transparent 42%, rgba(0, 0, 2, 0.82) 100%)'
            : 'radial-gradient(ellipse 88% 84% at 50% 48%, transparent 56%, rgba(15, 23, 42, 0.12) 100%)'
        }}
      />
    </div>
  );
}

export default AmbientBackground;
