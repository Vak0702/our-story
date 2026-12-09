import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import audioManager from "../utils/audioManager";

const ASSETS = `${import.meta.env.BASE_URL}assets/scenes/`;

const shots = [
  {
    id: "morning",
    image: "morning-text.png",
    text: "Soon, every morning began with a message from her.",
  },
  {
    id: "girl",
    image: "girl-morning-text.png",
    text: "And every little conversation became something to look forward to.",
  },
  {
    id: "chat",
    image: "chat-montage.png",
    text: "One message turned into hundreds.",
  },
  {
    id: "time",
    image: "day-to-night.png",
    text: "Minutes became hours...",
  },
  {
    id: "sunset",
    image: "sunset-to-midnight.png",
    text: "Yet they never ran out of things to talk about.",
  },
  {
    id: "call",
    image: "late-night-call.png",
    text: "And eventually, texts turned into endless calls.",
  },
  {
    id: "love",
    image: "boy-in-love.png",
    text: "Somewhere along the way, she became his favourite person.",
  },
];

const messages = [
  { text: "Good morninggg ☀️", sender: "her" },
  { text: "Good morning 😊", sender: "him" },
  { text: "Kya kar rahe ho?", sender: "her" },
  { text: "Nothing much, you?", sender: "him" },
  { text: "Accha suno...", sender: "her" },
  { text: "Haan bolo 😂", sender: "him" },
  { text: "Call karein?", sender: "her" },
  { text: "Haan, of course ❤️", sender: "him" },
];

export default function Connection({ onComplete }) {
  const container = useRef(null);
  const clockRef = useRef(null);
  const callRef = useRef(null);

  useGSAP(() => {
    gsap.set([
      ".connection-shot", ".cinematic-subtitle", ".connection-chapter",
      ".morning-message", ".floating-message", ".connection-clock",
      ".call-interface", ".connection-ending", ".fell-first",
      ".fell-harder", ".connection-heart"
    ], { autoAlpha: 0 });

    const tl = gsap.timeline();

    // CHAPTER INTRODUCTION

    tl.fromTo(
      ".connection-chapter",
      { autoAlpha: 0, y: 15 },
      { autoAlpha: 1, y: 0, duration: 1.5 },
      0
    );

    tl.to(".connection-chapter", {
      autoAlpha: 0,
      duration: 1,
    }, 3);

    // CINEMATIC SHOT HELPER

    function playShot(id, start, duration, zoom = 1.08) {
      const shot = `.connection-shot-${id}`;
      const caption = `.connection-caption-${id}`;

      tl.set(shot, {
        autoAlpha: 0,
        scale: 1,
      }, start);

      tl.to(shot, {
        autoAlpha: 1,
        duration: 0.8,
      }, start);

      tl.to(shot, {
        scale: zoom,
        duration,
        ease: "none",
      }, start);

      tl.to(caption, {
        autoAlpha: 1,
        duration: 0.8,
      }, start + 1);

      tl.to(caption, {
        autoAlpha: 0,
        duration: 0.7,
      }, start + duration - 1);

      tl.to(shot, {
        autoAlpha: 0,
        duration: 0.8,
      }, start + duration - 0.8);
    }

    // SHOT 1 — MORNING MESSAGE

    playShot("morning", 4, 6, 1.07);
    tl.call(() => {
      audioManager.playAmbience("birds.mp3", 0.15, 2);
    }, [], 4);

    tl.call(() => {
      audioManager.playSFX(
        "whatsapp-notification.mp3", 0.75
      );
    }, [], 6);

    tl.call(() => {
      audioManager.stopAmbience("birds.mp3", 2);
    }, [], 14);

    tl.fromTo(
      ".morning-message",
      { autoAlpha: 0, y: 25, scale: 0.9 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.8 },
      6
    );

    messages.forEach((message, index) => {
      tl.call(() => {
        audioManager.playSFX(
          "incoming-and-outgoing.mp3",
          message.sender === "her" ? 0.55 : 0.45
        );
      }, [], 17 + index * 0.85);
    });

    tl.to(".morning-message", {
      autoAlpha: 0,
      duration: 0.6,
    }, 9);

    // SHOT 2 — HER MORNING

    playShot("girl", 10, 6, 1.08);

    // SHOT 3 — ENDLESS CONVERSATIONS

    playShot("chat", 16, 10, 1.04);

    // DREAM LANTERN MAIN RIFF

    tl.call(() => {
      audioManager.cueMusic(52, 0.55);
    }, [], 16);

    tl.fromTo(
      ".floating-message",
      {
        autoAlpha: 0,
        y: 30,
        scale: 0.85,
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.85,
        ease: "back.out(1.4)",
      },
      17
    );

    tl.to(".floating-message", {
      autoAlpha: 0,
      y: -30,
      stagger: 0.08,
      duration: 0.5,
    }, 24.5);

    // SHOT 4 — TIME PASSING

    playShot("time", 26, 7, 1.05);

    tl.to(".connection-clock", {
      autoAlpha: 1,
      duration: 0.8,
    }, 27);

    const clock = { minutes: 9 * 60 };

    tl.to(clock, {
      minutes: 23 * 60 + 59,
      duration: 5,
      ease: "none",

      onUpdate: () => {
        const total = Math.floor(clock.minutes);
        const hours = Math.floor(total / 60);
        const minutes = total % 60;

        if (clockRef.current) {
          clockRef.current.textContent =
            `${String(hours).padStart(2, "0")}:` +
            `${String(minutes).padStart(2, "0")}`;
        }
      },
    }, 27);

    tl.to(".connection-clock", {
      autoAlpha: 0,
      duration: 0.7,
    }, 32);

    // SHOT 5 — SUNSET TO MIDNIGHT

    playShot("sunset", 33, 5, 1.08);

    let ringtone = null;

    tl.call(() => {
      ringtone = audioManager.playSFX(
        "whatsapp_incoming_call.mp3", 0.55
      );
    }, [], 36);

    tl.call(() => {
      if (ringtone) {
        ringtone.pause();
        ringtone.currentTime = 0;
        audioManager.effects?.delete(ringtone);
        ringtone = null;
      }
    }, [], 39);

    // SHOT 6 — LATE NIGHT CALLS

    playShot("call", 38, 10, 1.04);

    tl.call(() => {
      audioManager.playAmbience(
        "night-ambience.mp3", 0.12, 1.5
      );
    }, [], 39);

    tl.call(() => {
      audioManager.stopAmbience(
        "night-ambience.mp3", 2
      );
    }, [], 48);

    tl.to(".call-interface", {
      autoAlpha: 1,
      duration: 1,
    }, 39);

    const call = { seconds: 0 };

    tl.to(call, {
      seconds: 3 * 3600 + 24 * 60 + 18,
      duration: 7,
      ease: "none",

      onUpdate: () => {
        const total = Math.floor(call.seconds);
        const hours = Math.floor(total / 3600);
        const minutes = Math.floor((total % 3600) / 60);
        const seconds = total % 60;

        if (callRef.current) {
          callRef.current.textContent = [
            hours,
            minutes,
            seconds,
          ].map(n => String(n).padStart(2, "0")).join(":");
        }
      },
    }, 39);

    tl.to(".call-interface", {
      autoAlpha: 0,
      duration: 0.8,
    }, 47);

    // SHOT 7 — HE FELL HARDER

    playShot("love", 48, 8, 1.12);

    // EMOTIONAL FINALE

    tl.call(() => {
      audioManager.playSFX("magic-chime.mp3", 0.4);
    }, [], 60);

    tl.to(".connection-ending", {
      autoAlpha: 1,
      duration: 1.5,
    }, 56);

    tl.fromTo(
      ".fell-first",
      { autoAlpha: 0, y: 15, filter: "blur(6px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.8 },
      57
    );

    tl.fromTo(
      ".fell-harder",
      { autoAlpha: 0, y: 15, filter: "blur(6px)" },
      { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 2 },
      60
    );

    tl.fromTo(
      ".connection-heart",
      { autoAlpha: 0, scale: 0.5 },
      { autoAlpha: 1, scale: 1, duration: 1.2 },
      62
    );

    tl.to(".connection-ending", {
      autoAlpha: 0,
      duration: 1.5,
    }, 66);

    // CHAPTER IV

    // FADE OUT DREAM LANTERN

    tl.call(() => {
      audioManager.setMusicVolume(0, 3);
    }, [], 67.5);

    // Chapter IV displays its own title. Keep the original handoff time.
    tl.set(".connection-vignette", { autoAlpha: 0 }, 70.5);

    tl.call(() => {
      onComplete?.();
    }, [], 71);

    return () => {
      tl.kill();
      if (ringtone) {
        ringtone.pause();
        audioManager.effects?.delete(ringtone);
      }
      audioManager.stopAmbience("birds.mp3", 0);
      audioManager.stopAmbience("night-ambience.mp3", 0);
    };

  }, { scope: container });

  return (
    <section className="connection-scene" ref={container}>

      {/* CHAPTER TITLE */}

      <div className="connection-chapter">
        <p className="chapter-number">CHAPTER III</p>

        <h2 className="chapter-title">
          From Strangers to Something More
        </h2>
      </div>

      {/* ALL CINEMATIC SHOTS */}

      {shots.map((shot) => (
        <img
          key={shot.id}
          src={`${ASSETS}${shot.image}`}
          alt={shot.text}
          className={`connection-shot connection-shot-${shot.id}`}
          draggable={false}
          loading="eager"
        />
      ))}

      <div className="connection-vignette" />

      {/* SUBTITLES */}

      {shots.map((shot) => (
        <div
          key={shot.id}
          className={`cinematic-subtitle connection-caption-${shot.id}`}
        >
          {shot.text}
        </div>
      ))}

      {/* MORNING NOTIFICATION */}

      <div className="morning-message">
        <div className="morning-message-icon">💬</div>

        <div>
          <small>Her ♡ · now</small>
          <p>Good morninggg ☀️</p>
        </div>
      </div>

      {/* FLOATING CHAT MESSAGES */}

      <div className="floating-chat">

        {messages.map((message, index) => (
          <div
            key={index}
            className={`floating-message ${message.sender}`}
          >
            {message.text}
          </div>
        ))}

      </div>

      {/* ANIMATED DIGITAL CLOCK */}

      <div className="connection-clock">
        <p>Hours felt like minutes</p>
        <span ref={clockRef}>09:00</span>
        <small>And still, they kept talking...</small>
      </div>

      {/* ANIMATED PHONE CALL */}

      <div className="call-interface">

        <p className="call-label">
          CONNECTED ♡
        </p>

        <div className="call-timer" ref={callRef}>
          00:00:00
        </div>

        <div className="call-waveform">

          {Array.from({ length: 25 }, (_, i) => (
            <span
              key={i}
              style={{
                "--delay": `${i * 0.07}s`,
                "--wave-height": `${15 + (i * 13) % 40}px`,
              }}
            />
          ))}

        </div>

        <p className="call-caption">
          Just five more minutes...
        </p>

      </div>

      {/* EMOTIONAL ENDING */}

      <div className="connection-ending">

        <div className="connection-stars">
          {Array.from({ length: 35 }, (_, i) => (
            <span
              key={i}
              className="particle"
              style={{
                left: `${(i * 37.7) % 100}%`,
                top: `${(i * 19.3) % 100}%`,
                animationDelay: `-${i % 10}s`,
              }}
            />
          ))}
        </div>

        <p className="fell-first">
          She fell first...
        </p>

        <h2 className="fell-harder">
          But he fell harder.
        </h2>

        <div className="connection-heart">♡</div>

      </div>


    </section>
  );
}
