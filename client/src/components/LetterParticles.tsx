import { useEffect } from "react";

interface LetterParticlesProps {
  isActive: boolean;
}

export function LetterParticles({ isActive }: LetterParticlesProps) {
  useEffect(() => {
    if (!isActive) return;

    const canvas = document.getElementById("letter-particles-canvas") as HTMLCanvasElement | null;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particleCount = reducedMotion ? 16 : 54;
    const colors = ["#b38a54", "#a76563", "#dfbfc0", "#d3b883"];
    const particles = Array.from({ length: particleCount }, () => {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 0.08 + Math.random() * 0.16;
      return {
        x: 0.5,
        y: 0.46,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        size: 1.5 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.08,
        life: 1,
        duration: reducedMotion ? 700 : 1900 + Math.random() * 800,
      };
    });

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * ratio);
      canvas.height = Math.floor(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    const startedAt = performance.now();
    let frame = 0;

    const render = (now: number) => {
      const elapsed = now - startedAt;
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let activeParticles = 0;

      particles.forEach((particle) => {
        particle.x += particle.vx / 100;
        particle.y += particle.vy / 100;
        particle.vy += 0.004;
        particle.rotation += particle.rotationSpeed;
        particle.life = Math.max(0, 1 - elapsed / particle.duration);
        if (particle.life <= 0) return;
        activeParticles += 1;

        context.save();
        context.globalAlpha = particle.life * 0.75;
        context.translate(particle.x * window.innerWidth, particle.y * window.innerHeight);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.beginPath();
        context.moveTo(0, -particle.size);
        context.lineTo(particle.size * 0.58, 0);
        context.lineTo(0, particle.size);
        context.lineTo(-particle.size * 0.58, 0);
        context.closePath();
        context.fill();
        context.restore();
      });

      if (activeParticles > 0) frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [isActive]);

  if (!isActive) return null;

  return (
    <canvas
      id="letter-particles-canvas"
      className="letter-particles-canvas"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 50,
      }}
    />
  );
}
