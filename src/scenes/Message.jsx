import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import audioManager from "../utils/audioManager";

const ASSETS = `${import.meta.env.BASE_URL}assets/scenes/`;

const shots = [
  {
    id: "bedroom",
    image: "bedroom-wide.png",
    text: "It was just another ordinary evening...",
  },
  {
    id: "desk",
    image: "boy-at-desk.png",
    text: "Little did he know, everything was about to change.",
  },
  {
    id: "notification",
    image: "phone-notification.png",
    text: "And suddenly, his phone lit up.",
  },
  {
    id: "surprised",
    image: "boy-surprised.png",
    text: "Wait... it's her?",
  },
  {
    id: "girl",
    image: "girl-texting.png",
    text: "And just like that, two strangers became friends.",
  },
  {
    id: "lying",
    image: "boy-lying-down.png",
    text: "Who knew a simple Hieee could make his night so special?",
  },
];

const messages = [
  { sender: "her", text: "Hieee" },
  { sender: "her", text: "I got your number from Amogh." },
  { sender: "her", text: "Can you send me some notes?" },
  { sender: "her", text: "Also, let's be friends?" },
  { sender: "him", text: "Hieee! Yeah, sure 😊" },
];

export default function Message({ onComplete }) {
  const container = useRef(null);
  const timeline = useRef(null);

  const [showPhone, setShowPhone] = useState(false);
  const [opened, setOpened] = useState(false);
  const [messageCount, setMessageCount] = useState(0);

  useGSAP(() => {
    // Hide cinematic layers before the first frame.
    gsap.set(".message-shot", { autoAlpha: 0, scale: 1 });
    gsap.set(
      ".cinematic-subtitle, .message-chapter, .message-ending, .message-ending-first, .message-ending-second, .notification-glow",
      { autoAlpha: 0 }
    );

    const tl = gsap.timeline();
    timeline.current = tl;

    // CHAPTER INTRODUCTION

    tl.fromTo(
      ".message-chapter",
      { autoAlpha: 0, y: 15 },
      { autoAlpha: 1, y: 0, duration: 1.5 },
      0
    );

    tl.to(".message-chapter", {
      autoAlpha: 0,
      duration: 1,
    }, 3);

    // CINEMATIC SHOT HELPER

    const playShot = (
      id,
      start,
      duration,
      zoom = 1.08
    ) => {
      const shot = `.message-shot-${id}`;
      const caption = `.message-caption-${id}`;

      tl.set(shot, {
        scale: 1,
        autoAlpha: 0,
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
        y: 0,
        duration: 0.8,
      }, start + 1);

      tl.to(caption, {
        autoAlpha: 0,
        duration: 0.6,
      }, start + duration - 1);

      tl.to(shot, {
        autoAlpha: 0,
        duration: 0.8,
      }, start + duration - 0.8);
    };

    // SHOT 1 — BEDROOM

    playShot("bedroom", 4, 6, 1.06);

    // SHOT 2 — BOY AT DESK

    playShot("desk", 10, 6, 1.09);

    // SHOT 3 — NOTIFICATION

    playShot("notification", 16, 4, 1.06);

    // LOWER BACKGROUND MUSIC

    tl.call(() => {
      audioManager.setMusicVolume(0.04, 0.3);
    }, [], 16.4);

    // LOUD PHONE VIBRATION

    tl.call(() => {
      audioManager.playSFX("phone-vibration.mp3", 1);
    }, [], 16.8);

    // WHATSAPP NOTIFICATION SOUND

    tl.call(() => {
      audioManager.playSFX("whatsapp-notification.mp3", 0.85);
    }, [], 17);

    // NOTIFICATION GLOW

    tl.fromTo(
      ".notification-glow",
      { autoAlpha: 0 },
      {
        autoAlpha: 0.5,
        duration: 0.3,
        repeat: 3,
        yoyo: true,
      },
      16.8
    );

    // PHONE VIBRATION ANIMATION

    tl.to(".message-shot-notification", {
      x: 4,
      duration: 0.07,
      repeat: 5,
      yoyo: true,
    }, 17);

    // RESTORE BACKGROUND MUSIC

    tl.call(() => {
      audioManager.setMusicVolume(0.10, 1.5);
    }, [], 19);

    // SHOT 4 — SURPRISED REACTION

    playShot("surprised", 20, 5, 1.12);

    // PAUSE MOVIE FOR INTERACTIVE CHAT

    tl.addPause(25, () => {
      setShowPhone(true);
    });

    // SHOT 5 — GIRL TEXTING

    playShot("girl", 25.1, 6, 1.08);

    // SHOT 6 — BOY LYING DOWN

    playShot("lying", 31.1, 9, 1.07);

    // ENDING NARRATION

    tl.to(".message-ending", {
      autoAlpha: 1,
      duration: 1.5,
    }, 40.1);

    tl.fromTo(
      ".message-ending-first",
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 1.5, immediateRender: false },
      40.6
    );

    tl.fromTo(
      ".message-ending-second",
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 1.5, immediateRender: false },
      42.5
    );

    tl.to(".message-ending", {
      autoAlpha: 0,
      duration: 1.5,
    }, 48.5);

    // Fade to darkness; Chapter III renders its own title.
    tl.set(".message-shot, .cinematic-subtitle, .notification-glow, .message-vignette", {
      autoAlpha: 0,
    }, 50);

    tl.call(() => {
      onComplete?.();
    }, [], 51);

    return () => {
      tl.kill();
      timeline.current = null;
    };
  }, { scope: container });

  function nextMessage() {
    if (messageCount >= messages.length) return;

    setMessageCount((count) =>
      Math.min(count + 1, messages.length)
    );

    try {
      audioManager.playSFX(
        "incoming-and-outgoing.mp3", 0.65
      );
    } catch (error) {
      console.warn("Sound effect failed:", error);
    }
  }
  function continueMovie() {
    setShowPhone(false);
    timeline.current?.resume();
  }

  return (
    <section className="message-scene" ref={container}>

      {/* CHAPTER TITLE */}

      <div className="message-chapter">
        <p className="chapter-number">CHAPTER II</p>
        <h2 className="chapter-title">
          An Unexpected Hieee...
        </h2>
      </div>

      {/* CINEMATIC ARTWORK */}

      {shots.map((shot) => (
        <img
          key={shot.id}
          src={`${ASSETS}${shot.image}`}
          alt={shot.text}
          className={`message-shot message-shot-${shot.id}`}
          draggable={false}
          loading="eager"
          style={{ opacity: 0, visibility: "hidden", transition: "none" }}
        />
      ))}

      <div className="message-vignette" />
      <div className="notification-glow" />

      {/* SUBTITLES */}

      {shots.map((shot) => (
        <div
          key={shot.id}
          className={`cinematic-subtitle message-caption-${shot.id}`}
        >
          {shot.text}
        </div>
      ))}

      {/* INTERACTIVE PHONE */}

      {showPhone && (
        <div className="phone-overlay">

          <div className="story-phone">

            <div className="phone-notch" />

            <div className="phone-status">
              <span>10:24</span>
              <span>▮▮▮ ◉</span>
            </div>

            {!opened ? (
              <div className="phone-lockscreen">

                <h2>10:24</h2>
                <p>One ordinary evening</p>

                <button
                  className="incoming-notification"
                  onClick={() => {
                    setOpened(true);
                    setMessageCount(1);

                    try {
                      audioManager.playSFX(
                        "incoming-and-outgoing.mp3", 0.65
                      );
                    } catch (error) {
                      console.warn("Sound effect failed:", error);
                    }
                  }}
                >
                  <span className="notification-icon">
                    💬
                  </span>

                  <div>
                    <strong>New message</strong>
                    <p>Hieee...</p>
                    <small>Tap to open</small>
                  </div>
                </button>

              </div>
            ) : (
              <div className="story-chat">

                <div className="chat-header">

                  <div className="chat-avatar">♡</div>

                  <div>
                    <strong>Her ♡</strong>
                    <p>online</p>
                  </div>

                </div>

                <div
                  className="chat-messages"
                  aria-live="polite"
                >

                  {messages
                    .slice(0, messageCount)
                    .map((message, index) => (
                      <div
                        key={index}
                        className={`chat-bubble ${message.sender}`}
                      >
                        {message.text}

                        <small className="chat-time">
                          10:24 PM
                          {message.sender === "him" && " ✓✓"}
                        </small>
                      </div>
                    ))}

                  {messageCount < messages.length && (
                    <div className="typing-indicator">
                      <span />
                      <span />
                      <span />
                    </div>
                  )}

                </div>

                <div className="chat-footer">

                  {messageCount < messages.length ? (
                    <button onClick={nextMessage}>
                      {messageCount === messages.length - 1
                        ? "Send reply"
                        : "Read next message"}
                    </button>
                  ) : (
                    <button onClick={continueMovie}>
                      Continue our story ♡
                    </button>
                  )}

                </div>

              </div>
            )}

            <div className="phone-home-bar" />

          </div>

          <p className="phone-hint">
            Every story begins somewhere.
          </p>

        </div>
      )}

      {/* ENDING */}

      <div className="message-ending">

        <p className="message-ending-first">
          A simple message.
        </p>

        <p className="message-ending-second">
          The beginning of something beautiful.
        </p>

      </div>


    </section>
  );
}
