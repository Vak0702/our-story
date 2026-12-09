
import { useState } from "react";
import { Volume2, VolumeX, Play } from "lucide-react";

import Intro from "../scenes/Intro";
import Classroom from "../scenes/Classroom";
import Message from "../scenes/Message";
import Connection from "../scenes/Connection";
import Memories from "../scenes/Memories";

import audioManager from "../utils/audioManager";
import Birthday from "../scenes/birthday";
import Credits from "../scenes/credits";

export default function MoviePlayer() {
  const [currentScene, setCurrentScene] = useState("intro");
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [starting, setStarting] = useState(false);
  const [audioError, setAudioError] = useState(false);

  function beginStory() {
    setStarted(true);
  }

  function changeScene(nextScene) {
    audioManager.stopAllAmbience(1.2);

    switch (nextScene) {
      case "classroom":
        audioManager.setMusicVolume(0.28, 2);
        break;

      case "message":
        audioManager.setMusicVolume(0.25, 2);
        break;

      case "connection":
        audioManager.setMusicVolume(0.35, 2);
        break;

      case "memories":
        audioManager.stopMusic(0);
        break;

      case "birthday":
        audioManager.stopMusic(0);
        break;

      default:
        break;
    }

    setCurrentScene(nextScene);
  }

  function toggleSound() {
    setMuted(audioManager.toggleMute());
  }

  return (
    <main className="movie-player">

      {!started ? (
        <section className="movie-start-screen">

          <div className="start-glow" />

          <div className="start-particles">
            {Array.from({ length: 35 }, (_, i) => (
              <span
                key={i}
                style={{
                  left: `${(i * 37.7) % 100}%`,
                  top: `${(i * 19.3) % 100}%`,
                  animationDelay: `${-(i % 8)}s`,
                }}
              />
            ))}
          </div>

          <div className="start-content">

            <p className="start-eyebrow">
              A LITTLE FILM, MADE JUST FOR YOU
            </p>

            <h1>
              Every story begins
              <br />
              somewhere...
            </h1>

            <p className="start-description">
              And this one is yours.
            </p>

            <button
              className="start-button"
              onClick={beginStory}
              disabled={starting}
            >
              <Play size={18} />
              {starting ? "Preparing..." : "Begin Our Story"}
            </button>

            <p className="start-headphones">
              ♫ Best experienced with headphones
            </p>

            {audioError && (
              <div>
                <p>Unable to load the soundtrack.</p>

                <button
                  className="start-button"
                  onClick={() => setStarted(true)}
                >
                  Continue without music
                </button>
              </div>
            )}

          </div>

        </section>
      ) : (
        <>
          {currentScene === "intro" && (
            <Intro
              onComplete={() => changeScene("classroom")}
            />
          )}

          {currentScene === "classroom" && (
            <Classroom
              onComplete={() => changeScene("message")}
            />
          )}

          {currentScene === "message" && (
            <Message
              onComplete={() => changeScene("connection")}
            />
          )}

          {currentScene === "connection" && (
            <Connection
              onComplete={() => changeScene("memories")}
            />
          )}

          {currentScene === "memories" && (
            <Memories
              onComplete={() => changeScene("birthday")}
            />
          )}

          {currentScene === "birthday" && (
            <Birthday
              onComplete={() => changeScene("credits")}
            />
          )}

          {currentScene === "credits" && (
            <Credits />
          )}

          {currentScene !== "memories" && (
            <button
              className="movie-sound-toggle"
              onClick={toggleSound}
              aria-label={muted ? "Unmute audio" : "Mute audio"}
              title={muted ? "Unmute" : "Mute"}
            >
              {muted ? (
                <VolumeX size={21} />
              ) : (
                <Volume2 size={21} />
              )}
            </button>
          )}
        </>
      )}

      <div className="film-bar film-bar-top" />
      <div className="film-bar film-bar-bottom" />
      <div className="film-grain" />

    </main>
  );
}
