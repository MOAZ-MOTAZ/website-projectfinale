import { useEffect, useMemo, useRef, useState } from "react";
import { navigateTo } from "../lib/navigation";
import "../styles/teaser.css";

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const ZERO_COUNTDOWN: Countdown = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function getCountdown(milliseconds: number): Countdown {
  return {
    days: Math.floor(milliseconds / (1000 * 60 * 60 * 24)),
    hours: Math.floor((milliseconds / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((milliseconds / (1000 * 60)) % 60),
    seconds: Math.floor((milliseconds / 1000) % 60),
  };
}

export default function Teaser() {
  const [showDetails, setShowDetails] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [countdown, setCountdown] = useState<Countdown>(ZERO_COUNTDOWN);
  const redirectedRef = useRef(false);
  const targetDate = useMemo(() => new Date("2026-04-29T00:30:00Z").getTime(), []);

  useEffect(() => {
    const calculateCountdown = () => {
      const difference = targetDate - Date.now();

      if (difference <= 0) {
        setCountdown(ZERO_COUNTDOWN);
        if (!redirectedRef.current) {
          redirectedRef.current = true;
          setIsUnlocking(true);
          window.setTimeout(() => navigateTo("/home"), 850);
        }
        return;
      }

      setCountdown(getCountdown(difference));
    };

    calculateCountdown();
    const timer = window.setInterval(calculateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [targetDate]);

  const countdownParts = [
    [countdown.days, "days"],
    [countdown.hours, "hours"],
    [countdown.minutes, "minutes"],
    [countdown.seconds, "seconds"],
  ] as const;

  return (
    <main className={`teaser-shell ${isUnlocking ? "is-unlocking" : ""}`}>
      <a className="skip-link" href="#teaser-content">Skip to the countdown</a>
      <div className="teaser-orb teaser-orb-one" aria-hidden="true" />
      <div className="teaser-orb teaser-orb-two" aria-hidden="true" />

      <div className="teaser-frame">
        <header className="teaser-topline" aria-label="Birthday keepsake details">
          <span className="topline-mark" aria-hidden="true">M / 18</span>
          <span>A small birthday keepsake</span>
          <span className="topline-rule" aria-hidden="true" />
          <span>For Mariam</span>
        </header>

        <div className="teaser-layout" id="teaser-content">
          <section className="teaser-intro" aria-labelledby="teaser-title">
            <p className="eyebrow">Before the candles are lit</p>
            <h1 id="teaser-title">Something made <em>just</em> for you.</h1>
            <p className="teaser-lede">
              Not a grand production. Just a little corner of the internet, made slowly and with care, waiting for the right moment to open.
            </p>
            <div className="teaser-note" role="note">
              <span className="note-line" aria-hidden="true" />
              <p>Keep this page somewhere safe. The best part is almost here.</p>
            </div>
          </section>

          <aside className="countdown-panel" aria-labelledby="countdown-title">
            <div className="panel-kicker">
              <span className="panel-dot" aria-hidden="true" />
              <span id="countdown-title">The door opens in</span>
            </div>

            <div className="countdown-timer" role="timer" aria-live="polite" aria-atomic="true">
              {countdownParts.map(([value, label], index) => (
                <div className="countdown-unit" key={label}>
                  <span className="countdown-value">{String(value).padStart(index === 0 ? 1 : 2, "0")}</span>
                  <span className="countdown-label">{label}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="hint-trigger"
              onClick={() => setShowDetails((visible) => !visible)}
              aria-expanded={showDetails}
              aria-controls="hint-list"
            >
              <span>{showDetails ? "Close the little hints" : "A little hint"}</span>
              <span className="hint-trigger-icon" aria-hidden="true">{showDetails ? "−" : "+"}</span>
            </button>

            {showDetails && (
              <div className="hint-list" id="hint-list">
                <p><span>01</span> It is interactive, but not complicated.</p>
                <p><span>02</span> It was made with you in mind.</p>
                <p><span>03</span> It is meant to make you smile.</p>
              </div>
            )}

            <div className="panel-footer">
              <span>April 29, 2026</span>
              <span className="footer-line" aria-hidden="true" />
              <span>sweet 18</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
