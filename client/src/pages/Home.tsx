import { useEffect, useState } from "react";
import { LetterParticles } from "../components/LetterParticles";
import { navigateTo } from "../lib/navigation";
import "../styles/home-v2.css";

const MESSAGES = [
  { label: "A", message: "You have a way of making ordinary moments feel worth remembering." },
  { label: "B", message: "Your warmth reaches people more than you probably realize." },
  { label: "C", message: "You are stronger than the hard days you have had to carry." },
  { label: "D", message: "The world is better with your particular kind of light in it." },
  { label: "E", message: "You deserve a year that feels as kind as you are to everyone else." },
  { label: "F", message: "I am genuinely grateful that our paths found each other." },
];

function CelebrationCanvas({ trigger }: { trigger: number }) {
  useEffect(() => {
    if (!trigger) return;

    const canvas = document.getElementById("confetti-canvas") as HTMLCanvasElement | null;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particleCount = reducedMotion ? 12 : 44;
    const colors = ["#a86b59", "#c49a5b", "#dfbfc0", "#6a3445"];
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: -0.08 - Math.random() * 0.25,
      vx: (Math.random() - 0.5) * 0.005,
      vy: 0.002 + Math.random() * 0.004,
      size: 3 + Math.random() * 4,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.08,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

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

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.00004;
        particle.rotation += particle.spin;
        const alpha = Math.max(0, 1 - elapsed / (reducedMotion ? 850 : 2300));

        context.save();
        context.globalAlpha = alpha;
        context.translate(particle.x * window.innerWidth, particle.y * window.innerHeight);
        context.rotate(particle.rotation);
        context.fillStyle = particle.color;
        context.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 1.8);
        context.restore();
      });

      if (elapsed < (reducedMotion ? 900 : 2500)) frame = requestAnimationFrame(render);
    };

    frame = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [trigger]);

  if (!trigger) return null;
  return <canvas id="confetti-canvas" className="confetti-canvas" aria-hidden="true" />;
}

export default function Home() {
  const [currentSection, setCurrentSection] = useState<"welcome" | "surprise" | "letter">("welcome");
  const [unlockedMessages, setUnlockedMessages] = useState<number[]>([]);
  const [celebrationTrigger, setCelebrationTrigger] = useState(1);
  const [showLetterParticles, setShowLetterParticles] = useState(false);

  const triggerCelebration = () => setCelebrationTrigger((value) => value + 1);

  const handleUnlockMessage = (index: number) => {
    if (unlockedMessages.includes(index)) return;
    setUnlockedMessages((messages) => [...messages, index]);
    triggerCelebration();
  };

  const handleFinalMessage = () => {
    setCurrentSection("letter");
    setShowLetterParticles(true);
    triggerCelebration();
    window.setTimeout(() => setShowLetterParticles(false), 3200);
  };

  return (
    <main className="home-shell">
      <a className="skip-link" href="#birthday-content">Skip to the birthday message</a>
      <CelebrationCanvas trigger={celebrationTrigger} />
      <LetterParticles isActive={showLetterParticles} />

      {currentSection === "welcome" && (
        <section className="home-hero" id="birthday-content" aria-labelledby="welcome-title">
          <div className="home-hero-wash" aria-hidden="true" />
          <div className="home-topbar">
            <span className="topline-mark">M / 18</span>
            <span>April 29, 2026</span>
          </div>
          <div className="welcome-layout">
            <div className="welcome-copy">
              <p className="eyebrow">A little something for Mariam</p>
              <h1 id="welcome-title">Happy birthday, <em>M.</em></h1>
              <p className="welcome-subtitle">A small, carefully made corner of the internet for your sweet 18.</p>
              <button type="button" className="primary-action" onClick={() => setCurrentSection("surprise")}>
                <span>Open your gift</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="welcome-note" aria-label="A note about the gift">
              <div className="note-stamp">18</div>
              <p className="note-label">For the year ahead</p>
              <p className="note-copy">More brave days, more laughter, and more of the moments that feel like you.</p>
              <span className="note-signoff">made with care</span>
            </div>
          </div>
          <div className="home-footer-line"><span>scroll / tap to begin</span><span className="footer-line" aria-hidden="true" /><span>01 — 03</span></div>
        </section>
      )}

      {currentSection === "surprise" && (
        <section className="surprise-section" id="birthday-content" aria-labelledby="surprise-title">
          <div className="content-frame">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Six things worth saying</p>
                <h2 id="surprise-title">Open these slowly.</h2>
              </div>
              <div className="progress-note" role="status" aria-live="polite">
                <span>{String(unlockedMessages.length).padStart(2, "0")} / 06</span>
                <small>opened</small>
              </div>
            </div>

            <p className="section-intro">A few small reminders for the year you are stepping into. No rush — they will wait for you.</p>

            <div className="messages-grid">
              {MESSAGES.map((item, index) => {
                const isOpen = unlockedMessages.includes(index);
                return (
                  <button
                    type="button"
                    key={item.label}
                    className={`message-card ${isOpen ? "is-open" : ""}`}
                    onClick={() => handleUnlockMessage(index)}
                    aria-pressed={isOpen}
                  >
                    <span className="message-card-top"><span>Note {item.label}</span><span aria-hidden="true">{isOpen ? "opened" : "tap to open"}</span></span>
                    {isOpen ? <span className="message-copy">{item.message}</span> : <span className="message-cover">A note for you</span>}
                    <span className="message-card-bottom"><span aria-hidden="true">{isOpen ? "✦" : "· · ·"}</span><span>{isOpen ? "keep this one" : "01 / 06"}</span></span>
                  </button>
                );
              })}
            </div>

            <div className="section-actions">
              <button type="button" className="primary-action" onClick={handleFinalMessage}>
                <span>Read my letter</span>
                <span aria-hidden="true">→</span>
              </button>
              <p>There is one more thing I wanted to say properly.</p>
            </div>
          </div>
        </section>
      )}

      {currentSection === "letter" && (
        <section className="letter-section" id="birthday-content" aria-labelledby="letter-title">
          <div className="letter-layout">
            <div className="letter-aside">
              <p className="eyebrow">A letter for you</p>
              <span className="letter-number">18</span>
              <p>Keep the good parts. Make room for the new ones.</p>
              <button type="button" className="text-action" onClick={() => setCurrentSection("surprise")}>
                <span aria-hidden="true">←</span> Back to the notes
              </button>
            </div>

            <article className="letter-card">
              <header className="letter-header">
                <div><p className="letter-kicker">April 29, 2026</p><h2 id="letter-title">Dear Mariam,</h2></div>
                <span className="letter-seal" aria-hidden="true">M</span>
              </header>
              <div className="letter-content">
                <p>I don't think everything I want to say can truly fit into words, but I'll try.</p>
                <p>Since we started talking about seven months ago, you've become someone really important to me. You bring a kind of joy and light into my life that I didn't expect, and I genuinely enjoy every moment we spend talking.</p>
                <p>I admire how strong you are, especially when life isn't easy. You have a way of handling things that's honestly inspiring.</p>
                <p>I'm really grateful for the memories we've made so far, even the small ones, and I'm looking forward to many more.</p>
                <p>I know a website isn't enough to show how much I appreciate you, but I wanted to make something a little different for you.</p>
                <p>Happy 18th birthday. I hope your day is as wonderful as you are — and that nothing (not even sanawya amma) gets in the way of you enjoying it.</p>
              </div>
              <footer className="letter-footer"><span>with so much appreciation</span><span className="footer-line" aria-hidden="true" /><span>— M</span></footer>
            </article>
          </div>
        </section>
      )}
    </main>
  );
}
