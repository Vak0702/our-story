
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Play } from "lucide-react";
import { story } from "../data/story";
import audioManager from "../utils/audioManager";

export default function Intro({ onComplete }) {
  const container = useRef(null);
  const started = useRef(false);

  useGSAP(() => {
    gsap.from(".intro-element:not(.intro-button)", {
      opacity: 0,
      y: 25,
      filter: "blur(8px)",
      duration: 1.8,
      stagger: 0.6,
      ease: "power3.out",
    });
    gsap.fromTo(".intro-button",
      { opacity: 0, y: 15 },
      { opacity: 1, visibility: "visible", y: 0, duration: 0.9, delay: 1.8, ease: "power2.out", clearProps: "opacity,visibility,transform" }
    );
  }, { scope: container });

  const startMovie = () => {
    if (started.current) return;
    started.current = true;

    // Start Dream Lantern only when Play Our Story is clicked

    audioManager.playMusic("dream-lantern.mp3", {
      volume: 0.12,
      fade: 0.5,
      loop: false,
    })
      .then(() => {
        audioManager.setLoopRegion(26, 47);
      })
      .catch((error) => {
        console.warn("Background music failed:", error);
      });

    // Cinematic transition into Chapter I

    gsap.to(container.current, {
      opacity: 0,
      scale: 1.04,
      duration: 1.5,
      ease: "power2.inOut",
      onComplete,
    });
  };

  return (
    <section className="intro-scene" ref={container}>

      <div className="particles">
        {Array.from({ length: 50 }, (_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              left: `${(i * 73.7) % 100}%`,
              top: `${(i * 31.9) % 100}%`,
              animationDelay: `${-(i % 10)}s`,
              animationDuration: `${7 + i % 6}s`,
            }}
          />
        ))}
      </div>

      <div className="intro-content">
        <p className="intro-element eyebrow">
          A STORY BASED ON TRUE EVENTS
        </p>

        <h1 className="intro-element movie-title">
          {story.title}
        </h1>

        <p className="intro-element movie-subtitle">
          {story.subtitle}
          <br />
          A story neither saw coming.
        </p>

        <button
          type="button"
          className="intro-element play-button intro-button"
          onClick={startMovie}
        >
          <Play size={20} />
          Play Our Story
        </button>

        <p className="intro-element dedication">
          Made especially for you.
        </p>
      </div>

    </section>
  );
}