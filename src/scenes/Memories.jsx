
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const BASE = `${import.meta.env.BASE_URL}assets/`;
const MEDIA = `${BASE}memories/`;
const MUSIC = `${BASE}audio/dilruba-dilnasheen.mp3`;

const DURATION = 81;

const shots = [
  {
    id: "childhood",
    file: "photo-1.webp",
    type: "photo",
    start: 8,
    end: 16,
    style: "polaroid",
    caption: "Long before our story began...",
  },
  {
    id: "reveal",
    file: "photo-5.webp",
    type: "photo",
    start: 16,
    end: 20,
    style: "portrait",
    caption: "There was this beautiful girl.",
  },
  {
    id: "sunshine",
    file: "photo-2.webp",
    type: "photo",
    start: 20,
    end: 24,
    style: "portrait",
    caption: "A little sunshine in human form.",
  },
  {
    id: "film1",
    file: "video-1.mp4",
    type: "video",
    start: 24,
    end: 32,
    offset: 0,
    style: "film",
  },
  {
    id: "garden",
    file: "photo-3.webp",
    type: "photo",
    start: 32,
    end: 36,
    style: "polaroid",
    caption: "Beautiful, without even trying.",
  },
  {
    id: "film3",
    file: "video-3.mp4",
    type: "video",
    start: 36,
    end: 44,
    offset: 4,
    style: "portrait",
  },
  {
    id: "smile",
    file: "photo-4.webp",
    type: "photo",
    start: 44,
    end: 48,
    style: "portrait",
    caption: "And that smile...",
  },
  {
    id: "film2",
    file: "video-2.mp4",
    type: "video",
    start: 48,
    end: 56,
    offset: 0,
    style: "wide",
  },
  {
    id: "playful",
    file: "photo-6.webp",
    type: "photo",
    start: 56,
    end: 60,
    style: "polaroid",
    caption: "Never stop being you.",
  },
  {
    id: "film4",
    file: "video-4.mp4",
    type: "video",
    start: 60,
    end: 64,
    offset: 0,
    style: "film",
  },
  {
    id: "film5",
    file: "video-5.mp4",
    type: "video",
    start: 64,
    end: 68,
    offset: 0,
    style: "film",
  },
  {
    id: "final",
    file: "photo-7.webp",
    type: "photo",
    start: 73,
    end: 81,
    style: "portrait",
    caption: "If only you could see yourself through my eyes.",
  },
];

// Try common image extensions without renaming the original files.
function MemoryImage({ file, ...props }) {
  const [attempt, setAttempt] = useState(0);
  const stem = file.replace(/\.[^.]+$/, "");
  const candidates = [...new Set([file, ...["webp", "jpg", "jpeg", "png", "WEBP", "JPG", "JPEG", "PNG"].map(ext => `${stem}.${ext}`)])];
  return <img {...props} src={`${MEDIA}${candidates[attempt]}`}
    onError={() => {
      if (attempt < candidates.length - 1) setAttempt(attempt + 1);
      else console.error("Missing memory image:", file);
    }} />;
}

export default function Memories({ onComplete }) {
  const container = useRef(null);
  const audioRef = useRef(null);
  const timelineRef = useRef(null);
  const videosRef = useRef({});
  const completedRef = useRef(false);

  const [needsPlay, setNeedsPlay] = useState(false);
  const [finished, setFinished] = useState(false);
  const [audioError, setAudioError] = useState(false);

  useGSAP(() => {
    const audio = audioRef.current;
    completedRef.current = false;

    const tl = gsap.timeline({
      paused: true,
    });

    timelineRef.current = tl;

    // =====================================
    // OPENING TITLE
    // =====================================

    tl.fromTo(
      ".memories-chapter",
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 1.5 },
      0
    );

    tl.to(".memories-chapter", {
      opacity: 0,
      duration: 0.8,
    }, 3.2);

    tl.fromTo(
      ".memories-opening-line",
      { opacity: 0, filter: "blur(5px)" },
      { opacity: 1, filter: "blur(0px)", duration: 1.2 },
      4
    );

    tl.to(".memories-opening-line", {
      opacity: 0,
      duration: 0.8,
    }, 7.2);

    // =====================================
    // PHOTOGRAPHS AND VIDEO SHOTS
    // =====================================

    shots.forEach((shot) => {
      const layer = `.memory-shot-${shot.id}`;
      const frame = `${layer} .memory-frame`;
      const caption = `${layer} .memory-caption`;

      const duration = shot.end - shot.start;

      tl.fromTo(
        layer,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        shot.start
      );

      tl.fromTo(
        frame,
        {
          scale: 0.96,
          y: 12,
        },
        {
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        },
        shot.start
      );

      if (shot.type === "photo") {
        tl.fromTo(
          `${frame} .memory-media`,
          { scale: 1 },
          {
            scale: 1.06,
            duration,
            ease: "none",
          },
          shot.start
        );
      }

      if (shot.caption) {
        tl.fromTo(
          caption,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          shot.start + 0.7
        );
      }

      tl.to(layer, {
        opacity: 0,
        duration: 0.6,
      }, shot.end - 0.6);
    });

    // =====================================
    // GRAND PHOTO COLLAGE
    // =====================================

    tl.to(".memory-collage", {
      opacity: 1,
      duration: 0.5,
    }, 68);

    tl.fromTo(
      ".collage-photo",
      {
        opacity: 0,
        scale: 0.6,
        y: 60,
        rotation: 0,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        rotation: (i) => [-12, 8, -6, 10, -8, 5, -3][i],
        duration: 0.65,
        stagger: 0.42,
        ease: "back.out(1.4)",
      },
      68.2
    );

    tl.to(".memory-collage", {
      opacity: 0,
      duration: 0.8,
    }, 72.2);

    // =====================================
    // EMOTIONAL ENDING
    // =====================================

    tl.to(".memories-final-heart", {
      opacity: 1,
      scale: 1,
      duration: 1,
    }, 77);

    tl.to(".memories-final-heart", {
      opacity: 0,
      duration: 0.8,
    }, 80.2);

    // =====================================
    // MUSIC IS THE MASTER CLOCK
    // =====================================

    let active = true;

    function synchronize() {
      if (!active || !audio) return;

      const time = Math.min(audio.currentTime, DURATION);

      tl.time(time, false);

      shots.forEach((shot) => {
        if (shot.type !== "video") return;
        const video = videosRef.current[shot.id];
        if (!video) return;
        const visible = time >= shot.start && time < shot.end;
        if (!visible) {
          if (!video.paused) video.pause();
          video.playbackRate = 1;
          video.sceneStarted = false;
          return;
        }
        if (audio.paused) {
          video.pause();
          return;
        }
        if (video.readyState < 1 || video.seeking) return;
        const target = Math.max(0, Math.min(time - shot.start + (shot.offset || 0), video.duration - 0.05));
        if (!Number.isFinite(target)) return;
        if (!video.sceneStarted) {
          video.sceneStarted = true;
          if (Math.abs(video.currentTime - target) > 0.1) {
            video.currentTime = target;
            return;
          }
        }
        if (video.readyState < 2 || video.ended) return;
        // Let the decoder play continuously; avoid repeated seeks.
        const drift = target - video.currentTime;
        video.playbackRate = Math.abs(drift) < 0.15 ? 1 : Math.max(0.95, Math.min(1.05, 1 + drift * 0.08));
        if (video.paused && !video.playPending) {
          video.playPending = true;
          video.play().catch(error => console.warn("Memory video playback:", error))
            .finally(() => { video.playPending = false; });
        }
      });

      // Smoothly fade out the music.

      audio.volume =
        time >= 78
          ? Math.max(0, (81 - time) / 3)
          : 1;

      // End the chapter.

      if (time >= DURATION && !completedRef.current) {
        completedRef.current = true;

        audio.pause();

        Object.values(videosRef.current).forEach(
          (video) => video?.pause()
        );

        setFinished(true);
        onComplete?.();
      }
    }

    gsap.ticker.add(synchronize);

    // Try automatic playback.

    audio.volume = 1;

    audio.play().catch(() => {
      if (active) setNeedsPlay(true);
    });

    // Cleanup when the scene unmounts.

    return () => {
      active = false;

      gsap.ticker.remove(synchronize);

      audio.pause();

      Object.values(videosRef.current).forEach(
        (video) => video?.pause()
      );

      tl.kill();
    };

  }, { scope: container });

  async function startMusic() {
    try {
      await audioRef.current.play();
      setNeedsPlay(false);
    } catch {
      setAudioError(true);
    }
  }

  return (
    <section className="memories-scene" ref={container}>

      {/* SOUNDTRACK */}

      <audio
        ref={audioRef}
        src={MUSIC}
        preload="auto"
        onError={() => setAudioError(true)}
      />

      {/* BACKGROUND */}

      <div className="memories-background" />

      <div className="memories-particles">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="memory-particle"
            style={{
              left: `${(i * 37.7) % 100}%`,
              top: `${(i * 19.3) % 100}%`,
              animationDelay: `-${i % 8}s`,
            }}
          />
        ))}
      </div>

      {/* CHAPTER TITLE */}

      <div className="memories-chapter">
        <p className="chapter-number">CHAPTER IV</p>

        <h2 className="chapter-title">
          Through My Eyes
        </h2>
      </div>

      {/* OPENING NARRATION */}

      <div className="memories-opening-line">
        Before she became a part of his story...
        <br />
        <br />
        She was already the main character of her own.
      </div>

      {/* PHOTOS AND VIDEOS */}

      {shots.map((shot) => (
        <div
          key={shot.id}
          className={`memory-shot memory-shot-${shot.id}`}
        >
          {/* IMMERSIVE BACKGROUND */}

          <div className="memory-ambient">

            {shot.type === "photo" ? (
              <MemoryImage
                file={shot.file}
                alt=""
                draggable={false}
              />
            ) : (
              <img src={`${MEDIA}${shot.file.replace(/\.mp4$/i, "-poster.jpg")}`} alt="" draggable={false} />
            )}

          </div>

          <div className="memory-ambient-shade" />

          <div
            className={`memory-frame memory-frame-${shot.type === "video" && shot.style !== "wide" ? "video-polaroid" : shot.style}`}
          >

            {shot.type === "photo" ? (
              <MemoryImage
                file={shot.file}
                className="memory-media"
                alt={shot.caption || "A beautiful memory"}
                draggable={false}
              />
            ) : (
              <video
                ref={(el) => {
                  videosRef.current[shot.id] = el;
                }}
                src={`${MEDIA}${shot.file}`}
                className="memory-media"
                muted
                playsInline
                preload="auto"
              />
            )}

            {(shot.style === "polaroid" || (shot.type === "video" && shot.style !== "wide")) && (
              <div className="polaroid-note">
                Little moments, beautiful memories ♡
              </div>
            )}

          </div>

          {shot.caption && (
            <p className="memory-caption">
              {shot.caption}
            </p>
          )}

        </div>
      ))}

      {/* PHOTO COLLAGE */}

      <div className="memory-collage">

        {Array.from({ length: 7 }, (_, i) => (
          <div
            key={i}
            className={`collage-photo collage-photo-${i + 1}`}
          >
            <MemoryImage
              file={`photo-${i + 1}.webp`}
              alt=""
              draggable={false}
            />
            <div className="collage-note">♡</div>
          </div>
        ))}

      </div>

      <div className="memories-final-heart">
        ♡
      </div>

      {/* BROWSER AUTOPLAY FALLBACK */}

      {needsPlay && !audioError && (
        <div className="memories-play-overlay">
          <p>Some memories deserve a soundtrack.</p>

          <button onClick={startMusic}>
            Continue with music ♫
          </button>
        </div>
      )}

      {/* AUDIO ERROR */}

      {audioError && (
        <div className="memories-play-overlay">
          <p>Unable to play the soundtrack.</p>
          <button onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      )}

      {/* NEXT CHAPTER */}

      {finished && (
        <div className="memories-next-chapter">
          <p className="chapter-number">CHAPTER V</p>

          <h2 className="chapter-title">
            A Day Made Just for You
          </h2>

          <p>11th March ♡</p>
        </div>
      )}

    </section>
  );
}
