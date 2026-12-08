import confetti from 'canvas-confetti';
import {forwardRef, useCallback, useEffect, useImperativeHandle, useRef} from 'react';
import {playFireworkExplosion, playRocketWhoosh} from '../utils/audioEngine';

export interface FireworksHandle {
  launchRockets: (count?: number) => void;
  launchConfetti: () => void;
  launchGrandCelebration: () => void;
}

interface FireworksCanvasProps {
  muteSound: boolean;
  autoRockets?: boolean;
  autoConfetti?: boolean;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{x: number; y: number}>;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const PALETTE = [
  '#F59E0B',
  '#F43F5E',
  '#38BDF8',
  '#34D399',
  '#FDE047',
  '#FB923C',
  '#E879F9',
  '#FFFFFF',
];

export const FireworksCanvas = forwardRef<FireworksHandle, FireworksCanvasProps>(
  function FireworksCanvas({muteSound, autoRockets = false, autoConfetti = false}, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
    const confettiInstanceRef = useRef<ReturnType<typeof confetti.create> | null>(null);
    const rocketsRef = useRef<Rocket[]>([]);
    const particlesRef = useRef<Particle[]>([]);
    const muteRef = useRef(muteSound);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
      muteRef.current = muteSound;
    }, [muteSound]);

    // Dedicated confetti canvas inside the container so confetti renders even in native browser Fullscreen
    useEffect(() => {
      const cCanvas = confettiCanvasRef.current;
      if (!cCanvas) return;
      try {
        confettiInstanceRef.current = confetti.create(cCanvas, {
          resize: true,
          useWorker: false,
        });
      } catch {
        confettiInstanceRef.current = null;
      }
      return () => {
        try {
          confettiInstanceRef.current?.reset();
        } catch {
          // Ignore cleanup errors
        }
        confettiInstanceRef.current = null;
      };
    }, []);

    const spawnRocket = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (parent && (canvas.width === 0 || canvas.height === 0)) {
        canvas.width = parent.clientWidth || 800;
        canvas.height = parent.clientHeight || 500;
      }
      const w = canvas.width || 800;
      const h = canvas.height || 500;
      const startX = w * (0.15 + Math.random() * 0.7);
      const targetY = h * (0.14 + Math.random() * 0.28);
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      rocketsRef.current.push({
        x: startX,
        y: h + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(8.5 + Math.random() * 4.5),
        targetY,
        color,
        trail: [],
      });
      playRocketWhoosh(muteRef.current);
    }, []);

    const explodeRocket = useCallback((rocket: Rocket) => {
      playFireworkExplosion(muteRef.current);
      const count = 58 + Math.floor(Math.random() * 28);
      const secondaryColor = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.8 + Math.random() * 5.2;
        particlesRef.current.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          color: i % 3 === 0 ? secondaryColor : rocket.color,
          size: 1.8 + Math.random() * 2.2,
        });
      }
    }, []);

    const launchConfetti = useCallback((originX?: number) => {
      try {
        const fire = confettiInstanceRef.current || confetti;
        fire({
          particleCount: 80,
          spread: 80,
          startVelocity: 42,
          origin: {x: originX ?? 0.5, y: 0.72},
          colors: ['#F59E0B', '#F43F5E', '#10B981', '#38BDF8', '#FDE047', '#E879F9'],
        });
      } catch {
        // Ignore confetti failures in headless environments
      }
    }, []);

    const launchRockets = useCallback(
      (count = 4) => {
        for (let i = 0; i < count; i++) {
          window.setTimeout(() => {
            spawnRocket();
          }, i * 240);
        }
      },
      [spawnRocket],
    );

    const launchGrandCelebration = useCallback(() => {
      launchConfetti(0.35);
      launchConfetti(0.65);
      launchRockets(8);
      window.setTimeout(() => launchConfetti(0.5), 950);
    }, [launchConfetti, launchRockets]);

    // Continuous Rocket Loop when autoRockets is turned ON
    useEffect(() => {
      if (!autoRockets) return;
      launchRockets(3);
      const interval = window.setInterval(() => {
        launchRockets(2 + Math.floor(Math.random() * 2));
      }, 1600);
      return () => window.clearInterval(interval);
    }, [autoRockets, launchRockets]);

    // Continuous Confetti Loop when autoConfetti is turned ON
    useEffect(() => {
      if (!autoConfetti) return;
      launchConfetti(0.5);
      let step = 0;
      const interval = window.setInterval(() => {
        const origins = [0.25, 0.75, 0.5];
        launchConfetti(origins[step % origins.length]);
        step += 1;
      }, 1700);
      return () => window.clearInterval(interval);
    }, [autoConfetti, launchConfetti]);

    useImperativeHandle(
      ref,
      () => ({
        launchRockets,
        launchConfetti: () => launchConfetti(),
        launchGrandCelebration,
      }),
      [launchRockets, launchConfetti, launchGrandCelebration],
    );

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resize = () => {
        const parent = canvas.parentElement;
        if (!parent) return;
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        if (confettiCanvasRef.current) {
          confettiCanvasRef.current.width = parent.clientWidth;
          confettiCanvasRef.current.height = parent.clientHeight;
        }
      };
      resize();
      window.addEventListener('resize', resize);

      const observer =
        typeof ResizeObserver !== 'undefined' && canvas.parentElement
          ? new ResizeObserver(resize)
          : null;
      if (observer && canvas.parentElement) {
        observer.observe(canvas.parentElement);
      }

      const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const nextRockets: Rocket[] = [];
        for (const r of rocketsRef.current) {
          r.trail.push({x: r.x, y: r.y});
          if (r.trail.length > 10) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.08;

          for (let i = 0; i < r.trail.length; i++) {
            const pt = r.trail[i];
            const ratio = (i + 1) / r.trail.length;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 2.5 * ratio, 0, Math.PI * 2);
            ctx.fillStyle = r.color;
            ctx.globalAlpha = ratio * 0.7;
            ctx.fill();
          }

          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -0.8) {
            explodeRocket(r);
          } else {
            nextRockets.push(r);
          }
        }
        rocketsRef.current = nextRockets;

        const nextParticles: Particle[] = [];
        for (const p of particlesRef.current) {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy = p.vy * 0.985 + 0.065;
          p.alpha -= p.decay;

          if (p.alpha > 0.02) {
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
            nextParticles.push(p);
          }
        }
        particlesRef.current = nextParticles;
        ctx.globalAlpha = 1;

        rafRef.current = requestAnimationFrame(render);
      };

      rafRef.current = requestAnimationFrame(render);
      return () => {
        window.removeEventListener('resize', resize);
        observer?.disconnect();
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      };
    }, [explodeRocket]);

    return (
      <>
        <canvas
          ref={confettiCanvasRef}
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
          aria-hidden="true"
        />
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
          aria-hidden="true"
        />
      </>
    );
  },
);
