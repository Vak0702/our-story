import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { RotateCcw, MessageCircle } from 'lucide-react';
import audioManager from '../utils/audioManager';
import '../styles/credits.css';

const ASSETS = `${import.meta.env.BASE_URL}assets/scenes/`;
const HER_NAME = 'The Birthday Girl';
const credits = [
  ['A LITTLE FILM CALLED', 'It All Started With a Hieee...'],
  ['STARRING', HER_NAME, 'The main character, obviously.'],
  ['', 'Virat', 'The guy who fell harder.'],
  ['WRITTEN & DIRECTED BY', 'Virat'],
  ['INSPIRED BY', 'Real conversations.\nReal moments.\nReal memories.'],
  ['MUSIC FEATURED', 'Dream Lantern — RADWIMPS\nDilruba Dilnasheen — Rito Riba\nNandemonaiya — RADWIMPS (TheRNB instrumental)'],
  ['SPECIAL THANKS TO', 'Amogh', 'For unknowingly starting it all.'],
  ['DEDICATED TO', HER_NAME, '11th March ♡'],
  ['', 'THE END', 'Or perhaps, just the beginning.'],
];
const frames = ['classroom-wide.png','girl-laughing.png','boy-gazing.png','girl-texting.png','late-night-call.png','birthday/final-together.png'];

export default function Credits({ onReplay }) {
  const music = useRef(null);
  const root = useRef(null);
  const roll = useRef(null);
  const tl = useRef(null);
  const ended = useRef(false);
  const [phase, setPhase] = useState('roll');
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const audio = music.current;
    if (!audio) return;
    audio.volume = 0.45;
    audio.muted = audioManager.muted;
    audio.play().catch(error => console.warn('Credits audio:', error));
    return () => { gsap.killTweensOf(audio); audio.pause(); };
  }, []);

  function stopCreditsMusic() {
    const audio = music.current;
    if (!audio) return;
    gsap.killTweensOf(audio);
    gsap.to(audio, { volume: 0, duration: 1, onComplete: () => audio.pause() });
  }

  const { contextSafe } = useGSAP(() => {
    ended.current = false;
    const timeline = gsap.timeline();
    tl.current = timeline;
    timeline.fromTo(roll.current, { y: () => root.current.clientHeight }, {
      y: () => -roll.current.offsetHeight, duration: 42, ease: 'none'
    }, 0);
    frames.forEach((_, i) => timeline.call(() => setFrame(i), [], i * 7));
    timeline.call(() => finish(), [], 42);
    function finish() {
      if (ended.current) return;
      ended.current = true;
      setPhase('black');
      stopCreditsMusic();
    }
    return () => { tl.current = null; };
  }, { scope: root });

  useGSAP(() => {
    if (phase !== 'black') return;
    const delay = gsap.delayedCall(3, () => {
      setPhase('message');
      audioManager.playSFX('whatsapp-notification.mp3', 0.7);
    });
    return () => delay.kill();
  }, { scope: root, dependencies: [phase], revertOnUpdate: true });

  const skip = contextSafe(() => {
    if (ended.current) return;
    ended.current = true;
    tl.current?.pause();
    stopCreditsMusic();
    setPhase('black');
  });

  function replay() {
    audioManager.stopMusic(0);
    audioManager.stopAllAmbience(0);
    if (onReplay) onReplay();
    else window.location.reload();
  }

  return (
    <section className="movie-credits-scene" ref={root}>
      <audio ref={music} src={`${import.meta.env.BASE_URL}assets/audio/music/nandemonaiya-credits.mp3`} preload="auto" />
      {phase === 'roll' && <>
        <div className="credits-stills" aria-hidden="true">
          {frames.map((file,i) => <img key={file} src={`${ASSETS}${file}`} alt="" className={i === frame ? 'active' : ''} />)}
        </div>
        <div className="credits-roll" ref={roll}>
          {credits.map(([role,name,note],i) => <div className="credits-entry" key={i}>
            {role && <p>{role}</p>}
            <h2>{name}</h2>
            {note && <small>{note}</small>}
          </div>)}
        </div>
        <div className="credits-edge" />
        <button className="credits-skip" onClick={skip}>Skip credits →</button>
      </>}
      {phase === 'message' && <div className="credits-post">
        <div className="credits-notification">
          <header><MessageCircle size={20} /> WhatsApp <small>now</small></header>
          <div className="credits-bubble">Hieee... birthday girl!<br/><br/>Ab itni mehnat ke baad party toh banti hai 😂</div>
        </div>
        <button className="credits-replay" onClick={replay}><RotateCcw size={17}/> Replay Our Story</button>
      </div>}
    </section>
  );
}
