
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Heart, Mail, RotateCcw, Sparkles } from "lucide-react";
import audioManager from "../utils/audioManager";
import "../styles/birthday.css";

const ASSETS = `${import.meta.env.BASE_URL}assets/scenes/birthday/`;

// PERSONALIZE THESE LATER

const HER_NAME = "";

const LETTER = [
  "Happy Birthday!",

  "It's funny how one random message turned into so many conversations and memories.",

  "Thank you for being someone I can talk to about absolutely anything.",

  "I hope this year brings you everything you've been wishing for, countless reasons to smile, and all the happiness you deserve.",

  "Never stop being yourself.",

  "Have the happiest birthday! ♡",
];

const images = [
  { id: "night", file: "starry-night.png" },
  { id: "lanterns", file: "golden-lanterns.png" },
  { id: "cake", file: "birthday-cake.png" },
  { id: "blown", file: "birthday-cake-blown.png" },
  { id: "celebration", file: "birthday-celebration.png" },
  { id: "letter", file: "birthday-letter.png" },
  { id: "final", file: "final-together.png" },
];

export default function Birthday({ onReplay, onComplete }) {
  const container = useRef(null);
  const timeline = useRef(null);
  const candleGuard = useRef(false);
  const letterGuard = useRef(false);

  const [showWish, setShowWish] = useState(false);
  const [showEnvelope, setShowEnvelope] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [finished, setFinished] = useState(false);

  const { contextSafe } = useGSAP(() => {
    const tl = gsap.timeline();
    timeline.current = tl;

    // Prevent initial image flashing.

    gsap.set(
      [
        ".birthday-shot",
        ".birthday-chapter",
        ".birthday-caption",
        ".birthday-date",
        ".birthday-greeting",
        ".birthday-credits",
      ],
      { autoAlpha: 0 }
    );

    const showShot = (id, start, duration, zoom = 1.06) => {
      tl.set(
        `.birthday-shot-${id}`,
        { scale: 1, autoAlpha: 0 },
        start
      );

      tl.to(
        `.birthday-shot-${id}`,
        { autoAlpha: 1, duration: 1.2 },
        start
      );

      tl.to(
        `.birthday-shot-${id}`,
        {
          scale: zoom,
          duration,
          ease: "none",
        },
        start
      );
    };

    const hideShot = (id, time) => {
      tl.to(
        `.birthday-shot-${id}`,
        { autoAlpha: 0, duration: 1.2 },
        time
      );
    };

    const caption = (id, start, end) => {
      tl.fromTo(
        `.birthday-caption-${id}`,
        { autoAlpha: 0, y: 15 },
        { autoAlpha: 1, y: 0, duration: 1.2 },
        start
      );

      tl.to(
        `.birthday-caption-${id}`,
        { autoAlpha: 0, duration: 0.8 },
        end
      );
    };

    // CHAPTER V TITLE

    tl.fromTo(
      ".birthday-chapter",
      { autoAlpha: 0, y: 15 },
      { autoAlpha: 1, y: 0, duration: 1.5 },
      0
    );

    tl.to(
      ".birthday-chapter",
      { autoAlpha: 0, duration: 1 },
      3
    );

    // SCENE 1 — STARRY NIGHT

    showShot("night", 4, 10);

    caption("one", 5, 9);
    caption("two", 10, 13);

    hideShot("night", 13);

    // SCENE 2 — GOLDEN LANTERNS

    showShot("lanterns", 14, 11);

    tl.fromTo(
      ".birthday-date",
      { autoAlpha: 0, scale: 0.9, y: 15 },
      {
        autoAlpha: 1,
        scale: 1,
        y: 0,
        duration: 2,
        ease: "power2.out",
      },
      15
    );

    tl.call(() => {
      audioManager.playSFX("magic-chime.mp3", 0.4);
    }, [], 16);

    tl.to(
      ".birthday-date",
      { autoAlpha: 0, duration: 1 },
      23
    );

    hideShot("lanterns", 24);

    // SCENE 3 — BIRTHDAY CAKE

    showShot("cake", 25, 5, 1.02);

    caption("wish", 26, 29);

    // Wait for her to blow out the candles.

    tl.addPause(30, () => {
      setShowWish(true);
    });

    // CANDLES EXTINGUISHED

    tl.set(
      ".birthday-shot-blown",
      { scale: 1.02 },
      30.01
    );

    tl.to(
      ".birthday-shot-blown",
      { autoAlpha: 1, duration: 0.4 },
      30.01
    );

    tl.to(
      ".birthday-shot-cake",
      { autoAlpha: 0, duration: 0.4 },
      30.01
    );

    hideShot("blown", 32);

    // SCENE 4 — GRAND BIRTHDAY REVEAL

    showShot("celebration", 34, 12);

    tl.call(() => {
      setShowFireworks(true);
      audioManager.playSFX("magic-chime.mp3", 0.65);
    }, [], 34);

    tl.fromTo(
      ".birthday-greeting",
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 2 },
      36
    );

    tl.to(
      ".birthday-greeting",
      { autoAlpha: 0, duration: 1 },
      44
    );

    tl.call(() => {
      setShowFireworks(false);
    }, [], 45);

    hideShot("celebration", 45);

    // SCENE 5 — PERSONAL LETTER

    showShot("letter", 46, 5, 1.04);

    caption("letter", 47, 50);

    tl.addPause(51, () => {
      setShowEnvelope(true);
    });

    hideShot("letter", 51.01);

    // SCENE 6 — FINAL TOGETHER

    tl.set(
      ".birthday-shot-final",
      { scale: 1.08 },
      53
    );

    tl.to(
      ".birthday-shot-final",
      { autoAlpha: 1, duration: 1.5 },
      53
    );

    tl.to(
      ".birthday-shot-final",
      { scale: 1, duration: 10, ease: "none" },
      53
    );

    caption("final-one", 54, 58);
    caption("final-two", 59, 62);

    hideShot("final", 62);

    // END CREDITS

    tl.fromTo(
      ".birthday-credits",
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 2 },
      64
    );

    tl.to(".birthday-credits", {
      autoAlpha: 0,
      duration: 1.5,
    }, 69);

    tl.call(() => {
      if (onComplete) {
        onComplete();
      } else {
        setFinished(true);
      }
    }, [], 71);

    return () => {
      timeline.current = null;
      audioManager.stopAllAmbience(0);
    };

  }, { scope: container });

  // INTERACTIVE CANDLE BLOWING

  function blowCandles() {
    if (candleGuard.current) return;

    candleGuard.current = true;
    setShowWish(false);

    timeline.current?.resume();
  }

  // OPEN LETTER

  const openLetter = contextSafe(() => {
    if (letterGuard.current) return;

    letterGuard.current = true;

    setShowEnvelope(false);
    setLetterOpen(true);

    audioManager.playSFX("magic-chime.mp3", 0.35);
  });

  // CONTINUE AFTER READING

  function closeLetter() {
    setLetterOpen(false);
    timeline.current?.resume();
  }

  function replayStory() {
    audioManager.stopMusic(0);
    audioManager.stopAllAmbience(0);

    if (onReplay) {
      onReplay();
    } else {
      window.location.reload();
    }
  }

  return (
    <section className="birthday-scene" ref={container}>

      {/* CHAPTER TITLE */}

      <div className="birthday-chapter">
        <p className="chapter-number">CHAPTER V</p>
        <h2 className="chapter-title">
          A Day Made Just for You
        </h2>
      </div>

      {/* CINEMATIC ARTWORK */}

      {images.map((image) => (
        <img
          key={image.id}
          className={`birthday-shot birthday-shot-${image.id}`}
          src={`${ASSETS}${image.file}`}
          alt=""
          draggable={false}
          loading="eager"
        />
      ))}

      <div className="birthday-vignette" />

      {/* FLOATING GOLDEN PARTICLES */}

      <div className="birthday-particles" aria-hidden="true">
        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 73.7) % 100}%`,
              top: `${(i * 31.9) % 100}%`,
              animationDelay: `${-(i % 9)}s`,
              animationDuration: `${6 + i % 6}s`,
            }}
          />
        ))}
      </div>

      {/* OPENING NARRATION */}

      <p className="birthday-caption birthday-caption-one">
        But today isn't about how our story began...
      </p>

      <p className="birthday-caption birthday-caption-two">
        Today is about you.
      </p>

      {/* DATE REVEAL */}

      <div className="birthday-date">
        <p>Some days are more special than others...</p>

        <h1>11th March</h1>

        <p>The day the world became a little more beautiful.</p>

        <Heart size={25} strokeWidth={1.2} />
      </div>

      {/* MAKE A WISH */}

      <p className="birthday-caption birthday-caption-wish">
        And now, it's time to make a wish...
      </p>

      {showWish && (
        <div className="birthday-interaction birthday-wish">
          <p>Close your eyes and make a wish.</p>

          <button
            className="birthday-button"
            onClick={blowCandles}
          >
            <Sparkles size={18} />
            Blow Out the Candles
          </button>
        </div>
      )}

      {/* ANIMATED FIREWORKS */}

      {showFireworks && (
        <div className="birthday-fireworks" aria-hidden="true">

          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="birthday-burst"
              style={{
                left: `${12 + ((i * 29) % 76)}%`,
                top: `${10 + ((i * 17) % 42)}%`,
                animationDelay: `${i * 0.42}s`,
                "--firework-color": [
                  "#ffd36d",
                  "#ff91bd",
                  "#c4a2ff",
                  "#fff0b8",
                ][i % 4],
              }}
            >
              {Array.from({ length: 18 }, (_, j) => (
                <span
                  key={j}
                  style={{
                    "--angle": `${j * 20}deg`,
                  }}
                />
              ))}
            </div>
          ))}

          {Array.from({ length: 24 }, (_, i) => (
            <span
              key={`petal-${i}`}
              className="birthday-petal"
              style={{
                left: `${(i * 37.3) % 100}%`,
                animationDelay: `${-(i % 8)}s`,
                animationDuration: `${5 + i % 5}s`,
              }}
            />
          ))}

        </div>
      )}

      {/* BIRTHDAY GREETING */}

      <div className="birthday-greeting">
        {HER_NAME && <h2>{HER_NAME} ♡</h2>}

        <p>May this year be your best one yet.</p>
      </div>

      {/* LETTER INTRODUCTION */}

      <p className="birthday-caption birthday-caption-letter">
        Before this little movie ends, there's something
        I want to tell you...
      </p>

      {showEnvelope && (
        <div className="birthday-interaction">
          <button
            className="birthday-button"
            onClick={openLetter}
          >
            <Mail size={18} />
            Open My Letter
          </button>
        </div>
      )}

      {/* PERSONAL LETTER */}

      {letterOpen && (
        <div className="birthday-letter-overlay">

          <article
            className="birthday-letter-paper"
            role="dialog"
            aria-modal="true"
            aria-label="Birthday letter"
          >
            <Heart
              className="birthday-letter-heart"
              size={28}
            />

            <h2>A Little Letter for You</h2>

            <div className="birthday-letter-divider" />

            {LETTER.map((paragraph, i) => (
              <p
                key={i}
                style={{ animationDelay: `${i * 0.18}s` }}
              >
                {paragraph}
              </p>
            ))}

            <div className="birthday-letter-signature">
              — Virat
            </div>

            <button
              className="birthday-letter-button"
              onClick={closeLetter}
            >
              Continue Our Story ♡
            </button>

          </article>

        </div>
      )}

      {/* FINAL NARRATION */}

      <p className="birthday-caption birthday-caption-final-one">
        Here's to more random conversations,
        endless laughter and unforgettable memories.
      </p>

      <p className="birthday-caption birthday-caption-final-two">
        Happy Birthday, once again.
      </p>

      {/* END CREDITS */}

      <div className="birthday-credits">

        <Heart size={32} strokeWidth={1} />

        <p>And to think...</p>

        <h2>It All Started With a Hieee...</h2>

        <span>Made especially for you.</span>

        <small>11th March ♡</small>

        {finished && (
          <button
            className="birthday-button birthday-replay"
            onClick={replayStory}
          >
            <RotateCcw size={17} />
            Replay Our Story
          </button>
        )}

      </div>

    </section>
  );
}
