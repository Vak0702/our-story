
import gsap from "gsap";

const BASE = `${import.meta.env.BASE_URL}assets/audio/`;

class AudioManager {
  constructor() {
    this.music = null;
    this.currentTrack = null;
    this.ambience = {};
    this.effects = new Set();

    this.musicVolume = 0.35;
    this.sfxVolume = 0.75;
    this.muted = false;
  }

  // =====================================
  // BACKGROUND MUSIC
  // =====================================

  async playMusic(
    file,
    { volume = 0.35, fade = 2, loop = true } = {}
  ) {
    this.musicVolume = volume;

    // Don't restart the same soundtrack.
    if (this.currentTrack === file && this.music) {
      this.setMusicVolume(volume, fade);

      if (this.music.paused) {
        await this.music.play();
      }

      return;
    }

    const previous = this.music;

    const audio = new Audio(`${BASE}music/${file}`);

    audio.loop = loop;
    audio.volume = 0;
    audio.muted = this.muted;

    await audio.play();

    this.music = audio;
    this.currentTrack = file;

    // Fade out the previous soundtrack.
    if (previous) {
      gsap.killTweensOf(previous);

      gsap.to(previous, {
        volume: 0,
        duration: fade,
        onComplete: () => {
          previous.pause();
        },
      });
    }

    // Fade in the new soundtrack.
    gsap.to(audio, {
      volume,
      duration: fade,
      ease: "power2.inOut",
    });
  }

  setMusicVolume(volume, duration = 1) {
    this.musicVolume = Math.max(0, Math.min(1, volume));

    if (!this.music) return;

    gsap.killTweensOf(this.music);

    gsap.to(this.music, {
      volume: this.musicVolume,
      duration,
      ease: "power2.inOut",
    });
  }

  stopMusic(duration = 2) {
    this.clearLoopRegion();
    if (!this.music) return;

    const audio = this.music;

    this.music = null;
    this.currentTrack = null;

    gsap.killTweensOf(audio);

    if (duration === 0) {
      audio.pause();
      audio.volume = 0;
      audio.currentTime = 0;
      return;
    }

    gsap.to(audio, {
      volume: 0,
      duration,
      onComplete: () => {
        audio.pause();
        audio.currentTime = 0;
      },
    });
  }


  // =====================================
  // SOUND EFFECTS
  // =====================================

  playSFX(file, volume = this.sfxVolume) {
    const audio = new Audio(`${BASE}sfx/${file}`);

    audio.volume = Math.max(0, Math.min(1, volume));
    audio.muted = this.muted;

    this.effects.add(audio);

    const cleanup = () => {
      this.effects.delete(audio);
    };

    audio.addEventListener("ended", cleanup, {
      once: true,
    });

    audio.play().catch((error) => {
      cleanup();
      console.warn(`Unable to play ${file}`, error);
    });

    return audio;
  }

  // =====================================
  // LOOPING ENVIRONMENTAL SOUNDS
  // =====================================

  playAmbience(file, volume = 0.15, fade = 1.5) {
    if (this.ambience[file]) return;

    const audio = new Audio(`${BASE}sfx/${file}`);

    audio.loop = true;
    audio.volume = 0;
    audio.muted = this.muted;

    this.ambience[file] = audio;

    audio.play().then(() => {
      if (this.ambience[file] !== audio) {
        audio.pause();
        return;
      }

      gsap.to(audio, {
        volume,
        duration: fade,
      });
    }).catch((error) => {
      delete this.ambience[file];
      console.warn(`Unable to play ${file}`, error);
    });
  }

  stopAmbience(file, fade = 1.5) {
    const audio = this.ambience[file];

    if (!audio) return;

    delete this.ambience[file];

    gsap.killTweensOf(audio);

    gsap.to(audio, {
      volume: 0,
      duration: fade,
      onComplete: () => audio.pause(),
    });
  }

  stopAllAmbience(fade = 1.5) {
    Object.keys(this.ambience).forEach((file) => {
      this.stopAmbience(file, fade);
    });
  }

  // =====================================
  // AUDIO DUCKING
  // =====================================

  duckMusic(volume = 0.1, hold = 0.8) {
    if (!this.music) return;

    const audio = this.music;

    gsap.killTweensOf(audio);

    gsap.timeline()
      .to(audio, {
        volume,
        duration: 0.2,
      })
      .to(audio, {
        volume: this.musicVolume,
        duration: 0.8,
        delay: hold,
      });
  }

  setLoopRegion(start, end) {
    this.clearLoopRegion();

    const audio = this.music;
    if (!audio) return;

    audio.loop = false;
    this.loopAudio = audio;

    this.loopHandler = () => {
      if (audio.currentTime >= end) {
        audio.currentTime =
          start + ((audio.currentTime - end) % (end - start));
      }
    };

    audio.addEventListener(
      "timeupdate",
      this.loopHandler
    );
  }

  clearLoopRegion() {
    if (this.loopAudio && this.loopHandler) {
      this.loopAudio.removeEventListener(
        "timeupdate",
        this.loopHandler
      );
    }

    this.loopAudio = null;
    this.loopHandler = null;
  }

  async cueMusic(time, volume = 0.4) {
    this.clearLoopRegion();

    const audio = this.music;
    if (!audio) return;

    gsap.killTweensOf(audio);

    audio.loop = false;
    audio.currentTime = time;
    audio.volume = volume;

    this.musicVolume = volume;

    try {
      await audio.play();
    } catch (error) {
      console.warn("Music cue failed", error);
    }
  }

  // =====================================
  // MUTE CONTROL
  // =====================================

  toggleMute() {
    this.muted = !this.muted;

    if (this.music) {
      this.music.muted = this.muted;
    }

    Object.values(this.ambience).forEach((audio) => {
      audio.muted = this.muted;
    });

    this.effects.forEach((audio) => {
      audio.muted = this.muted;
    });

    return this.muted;
  }
}

const audioManager = new AudioManager();

export default audioManager;
