import React, { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../config/offerConfig';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vRot: number;
  shape: 'rect' | 'circle';
  alpha: number;
  drag: number;
}

const CONFETTI_COLORS = [
  '#10B981',
  '#34D399',
  '#EC4899',
  '#F472B6',
  '#FBCFE8',
  '#F59E0B',
];

export const ConfirmationHero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const width = canvas.parentElement?.clientWidth || 900;
    const originX = width / 2;
    const originY = 68;

    const particles: Particle[] = Array.from({ length: 48 }, (_, i) => {
      const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.15;
      const speed = 3 + Math.random() * 5.2;
      return {
        x: originX + (Math.random() - 0.5) * 36,
        y: originY + (Math.random() - 0.5) * 16,
        vx: Math.cos(spreadAngle) * speed * (1.05 + Math.random() * 0.35),
        vy: Math.sin(spreadAngle) * speed - 1,
        size: 4 + Math.random() * 5,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.18,
        shape: i % 3 === 0 ? 'circle' : 'rect',
        alpha: 1,
        drag: 0.975 + Math.random() * 0.012,
      };
    });

    const startTime = performance.now();
    const duration = 3400;

    const render = (now: number) => {
      const elapsed = now - startTime;
      const parentW = canvas.parentElement?.clientWidth || width;
      const parentH = canvas.parentElement?.clientHeight || 340;
      ctx.clearRect(0, 0, parentW, parentH);

      const fadeProgress = Math.max(0, (elapsed - 1800) / (duration - 1800));

      let alive = false;
      for (const p of particles) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + 0.13;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;
        p.alpha = Math.max(0, 1 - fadeProgress);

        if (p.alpha > 0.01 && p.y < parentH + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha * 0.85;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size * 0.55, -p.size * 0.28, p.size * 1.1, p.size * 0.56);
          }
          ctx.restore();
        }
      }

      if (alive && elapsed < duration) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, parentW, parentH);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="confirmacao"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF7FA] via-white to-white pt-10 pb-8 sm:pt-12 sm:pb-10"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      <div className="relative z-20 mx-auto max-w-[820px] px-4 sm:px-6 text-center">
        {/* Animated Green Check Emblem */}
        <div className="relative mx-auto mb-5 flex h-20 w-20 items-center justify-center animate-fade-up">
          <span
            aria-hidden="true"
            className="animate-success-ring-1 absolute inset-0 rounded-full border-2 border-emerald-400/50"
          />
          <span
            aria-hidden="true"
            className="animate-success-ring-2 absolute inset-0 rounded-full border border-pink-300/60"
          />
          <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 shadow-[0_10px_28px_-8px_rgba(16,185,129,0.35)] ring-1 ring-emerald-200/80">
            <svg
              className="h-12 w-12"
              viewBox="0 0 56 56"
              fill="none"
              role="img"
              aria-label="Pagamento concluído com sucesso"
            >
              <circle
                cx="28"
                cy="28"
                r="25"
                stroke="#10B981"
                strokeWidth="2.5"
                fill="#10B981"
                fillOpacity="0.1"
                className="animate-check-circle"
              />
              <path
                d="M17.5 28.8L24.5 35.8L39 20.5"
                stroke="#059669"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-check-mark"
              />
            </svg>
          </div>
        </div>

        {/* Concise Status Line */}
        <div className="animate-fade-up-delay-1 mb-2.5 flex items-center justify-center gap-2 text-xs font-medium text-emerald-700">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
          <span>Pagamento confirmado</span>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span className="text-slate-500 tabular-nums">#{COMPANY_INFO.protocolCode}</span>
        </div>

        <h1
          className="animate-fade-up-delay-1 font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-bold tracking-tight text-slate-900 leading-tight"
          style={{ textWrap: 'balance' }}
        >
          PARABÉNS! SEU PAGAMENTO FOI CONCLUÍDO COM SUCESSO!
        </h1>

        <p className="animate-fade-up-delay-2 mx-auto mt-3.5 max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
          Seu processo avançou com sucesso! Agora você pode solicitar sua Carta de Quitação para
          ter um comprovante formal do serviço realizado.
        </p>
      </div>
    </section>
  );
};
