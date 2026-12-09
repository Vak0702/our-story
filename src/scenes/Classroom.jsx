
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import audioManager from "../utils/audioManager";

const ASSETS = `${import.meta.env.BASE_URL}assets/scenes/`;

const shots = [
  {
    id: "wide",
    image: "classroom-wide.png",
    text: "It was just another ordinary day...",
  },
  {
    id: "girl",
    image: "girl-laughing.png",
    text: "Until he noticed her.",
  },
  {
    id: "boy",
    image: "boy-gazing.png",
    text: "He quietly admired her from a distance.",
  },
  {
    id: "eyes",
    image: "eye-contact.png",
    text: "And suddenly... their eyes met.",
  },
  {
    id: "blush",
    image: "boy-blushing.png",
    text: "He immediately looked away.",
  },
];

export default function Classroom({ onComplete }) {
  const container = useRef(null);

  useGSAP(() => {

    // INITIAL STATE — PREVENT UNWANTED FLASHES

    gsap.set(".cinematic-shot", {
      autoAlpha: 0,
      scale: 1,
    });

    gsap.set(".cinematic-subtitle", {
      autoAlpha: 0,
    });

    gsap.set(
      [
        ".classroom-chapter",
        ".classroom-ending",
        ".ending-line-one",
        ".ending-line-two",
        ".heartbeat-glow",
      ],
      {
        autoAlpha: 0,
      }
    );

    const tl = gsap.timeline();

    // SYNCHRONIZE DREAM LANTERN

    tl.call(() => {
      audioManager.cueMusic(2, 0.12);
      audioManager.setLoopRegion(26, 47);
    }, [], 0);

    // CHAPTER TITLE

    tl.fromTo(
      ".classroom-chapter",
      {
        autoAlpha: 0,
        y: 15,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
      },
      0
    );

    tl.to(".classroom-chapter", {
      autoAlpha: 0,
      duration: 1,
    }, 3);

    // HELPER FUNCTION FOR EACH SHOT

    const playShot = (
      id,
      start,
      duration,
      zoom = 1.08,
      origin = "center center",
      fade = 0.8
    ) => {
      const shot = `.shot-${id}`;
      const caption = `.caption-${id}`;

      // Reset the image before revealing it

      tl.set(shot, {
        autoAlpha: 0,
        scale: 1,
        transformOrigin: origin,
      }, start);

      // Fade in

      tl.to(shot, {
        autoAlpha: 1,
        duration: fade,
        ease: "power1.inOut",
      }, start);

      // Cinematic camera movement

      tl.to(shot, {
        scale: zoom,
        duration,
        ease: "none",
      }, start);

      // Reveal subtitle

      tl.to(caption, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
      }, start + 1);

      // Hide subtitle

      tl.to(caption, {
        autoAlpha: 0,
        duration: 0.6,
      }, start + duration - 1);

      // Fade out image

      tl.to(shot, {
        autoAlpha: 0,
        duration: fade,
        ease: "power1.inOut",
      }, start + duration - fade);
    };

    // SHOT 1 — CLASSROOM

    playShot(
      "wide",
      4,
      7,
      1.06
    );

    // Classroom ambience

    tl.call(() => {
      audioManager.playAmbience(
        "classroom.mp3",
        0.18,
        2
      );
    }, [], 4);

    // SHOT 2 — HER SMILE

    playShot(
      "girl",
      11,
      7,
      1.12,
      "45% 40%"
    );

    // SHOT 3 — SECRET ADMIRATION

    playShot(
      "boy",
      18,
      7,
      1.12,
      "75% 40%"
    );

    // SHOT 4 — EYE CONTACT

    playShot(
      "eyes",
      25,
      4,
      1.04,
      "center center",
      0.15
    );

    // Lower classroom ambience

    tl.call(() => {
      audioManager.stopAmbience(
        "classroom.mp3",
        0.5
      );
    }, [], 24.8);

    // Temporarily soften background music

    tl.call(() => {
      audioManager.setMusicVolume(
        0.05,
        0.3
      );
    }, [], 24.8);

    // HEARTBEAT SOUND

    let heartbeat = null;

    tl.call(() => {
      heartbeat = audioManager.playSFX(
        "heartbeat.mp3",
        0.8
      );
    }, [], 25.3);

    // HEARTBEAT GLOW ANIMATION

    tl.to(".heartbeat-glow", {
      autoAlpha: 0.45,
      duration: 0.15,
      repeat: 3,
      yoyo: true,
    }, 25.3);

    tl.fromTo(
      ".shot-eyes",
      {
        filter: "brightness(1)",
      },
      {
        filter: "brightness(1.12)",
        duration: 0.2,
        repeat: 3,
        yoyo: true,
        immediateRender: false,
      },
      25.3
    );

    // SHOT 5 — CAUGHT STARING

    playShot(
      "blush",
      29,
      7,
      1.09,
      "75% 45%",
      0.15
    );

    // Stop heartbeat and return to reality

    tl.call(() => {
      if (heartbeat) {
        heartbeat.pause();
        heartbeat.currentTime = 0;
        audioManager.effects?.delete(heartbeat);
        heartbeat = null;
      }

      audioManager.setMusicVolume(
        0.12,
        1.5
      );

      audioManager.playAmbience(
        "classroom.mp3",
        0.12,
        1.5
      );
    }, [], 29);

    // FINAL NARRATION

    tl.call(() => {
      audioManager.stopAmbience(
        "classroom.mp3",
        2
      );
    }, [], 36);

    tl.to(".classroom-ending", {
      autoAlpha: 1,
      duration: 1.5,
    }, 36);

    tl.fromTo(
      ".ending-line-one",
      {
        autoAlpha: 0,
        y: 10,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.5,
        immediateRender: false,
      },
      36.5
    );

    tl.fromTo(
      ".ending-line-two",
      {
        autoAlpha: 0,
        y: 10,
      },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.5,
        immediateRender: false,
      },
      38
    );

    // Smoothly fade the narration into darkness

    tl.to(".classroom-ending", {
      autoAlpha: 0,
      duration: 1.5,
    }, 44);

    // Ensure all cinematic elements are hidden

    tl.set([
      ".cinematic-shot",
      ".cinematic-subtitle",
      ".heartbeat-glow",
      ".classroom-dust",
      ".classroom-vignette",
    ], {
      autoAlpha: 0,
    }, 45.5);

    // TRANSITION TO CHAPTER II
    // The next chapter displays its own title.

    tl.call(() => {
      onComplete?.();
    }, [], 46);

    // CLEANUP

    return () => {
      tl.kill();

      if (heartbeat) {
        heartbeat.pause();
        audioManager.effects?.delete(heartbeat);
      }

      audioManager.stopAmbience(
        "classroom.mp3",
        0
      );
    };

  }, { scope: container });

  return (
    <section
      className="classroom-scene"
      ref={container}
    >

      {/* CHAPTER INTRODUCTION */}

      <div className="classroom-chapter">

        <p className="chapter-number">
          CHAPTER I
        </p>

        <h2 className="chapter-title">
          The First Glance
        </h2>

      </div>

      {/* ALL CINEMATIC SHOTS */}

      {shots.map((shot) => (
        <img
          key={shot.id}
          className={`cinematic-shot shot-${shot.id}`}
          src={`${ASSETS}${shot.image}`}
          alt={shot.text}
          draggable={false}
          loading="eager"
        />
      ))}

      {/* LIGHTING EFFECTS */}

      <div className="classroom-vignette" />

      <div className="heartbeat-glow" />

      {/* FLOATING DUST */}

      <div className="classroom-dust">

        {Array.from({ length: 35 }, (_, i) => (
          <span
            key={i}
            className="dust-particle"
            style={{
              left: `${(i * 73.7) % 100}%`,
              top: `${(i * 31.9) % 100}%`,
              animationDelay: `${-(i % 8)}s`,
              animationDuration: `${7 + i % 6}s`,
            }}
          />
        ))}

      </div>

      {/* SUBTITLES */}

      {shots.map((shot) => (
        <div
          key={shot.id}
          className={`cinematic-subtitle caption-${shot.id}`}
        >
          {shot.text}
        </div>
      ))}

      {/* ENDING NARRATION */}

      <div className="classroom-ending">

        <p className="ending-line-one">
          They were still strangers...
        </p>

        <p className="ending-line-two">
          But destiny had other plans.
        </p>

      </div>

    </section>
  );
}
