import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Volume2, VolumeX, ArrowDown, ArrowUpRight } from 'lucide-react';

const chapters = [
  {
    id: 'kashmir',
    label: '01 / KASHMIR',
    video: '/videos/kashmir.mp4',
    quote: 'Best Experience of 2026.',
    author: 'Prashant Mishra',
    position: 'center center',
  },
  {
    id: 'ladakh',
    label: '02 / LADAKH',
    video: '/videos/ladakh.mp4',
    quote: "We ain't tensed, we trekked.",
    author: '',
    position: 'center center',
  },
];

function VideoLayer({ chapter, opacity, muted }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
    const play = () => video.play().catch(() => {});
    play();
    document.addEventListener('visibilitychange', play);
    return () => document.removeEventListener('visibilitychange', play);
  }, [muted]);

  return (
    <motion.div className="video-layer" style={{ opacity }}>
      <video
        ref={videoRef}
        className="background-video"
        src={chapter.video}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="auto"
        style={{ objectPosition: chapter.position }}
      />
      <div className="video-shade" />
    </motion.div>
  );
}

export default function App() {
  const scrollTrack = useRef(null);
  const [muted, setMuted] = useState(true);
  const [active, setActive] = useState(0);
  const [soundReady, setSoundReady] = useState(false);
  const { scrollYProgress } = useScroll({ target: scrollTrack, offset: ['start start', 'end end'] });

  const firstOpacity = useTransform(scrollYProgress, [0, 0.42, 0.58, 1], [1, 1, 0, 0]);
  const secondOpacity = useTransform(scrollYProgress, [0, 0.42, 0.58, 1], [0, 0, 1, 1]);
  const firstTextOpacity = useTransform(scrollYProgress, [0.05, 0.2, 0.4, 0.5], [0, 1, 1, 0]);
  const secondTextOpacity = useTransform(scrollYProgress, [0.52, 0.68, 0.9, 1], [0, 1, 1, 1]);
  const firstTextY = useTransform(scrollYProgress, [0.05, 0.2], [28, 0]);
  const secondTextY = useTransform(scrollYProgress, [0.52, 0.68], [28, 0]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.08, 0.22, 0.34], [1, 1, 0, 0]);

  useEffect(() => {
    const update = () => {
      const p = scrollTrack.current
        ? scrollTrack.current.getBoundingClientRect().top * -1 / Math.max(1, scrollTrack.current.offsetHeight - window.innerHeight)
        : 0;
      setActive(p > 0.5 ? 1 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  const ringBell = () => {
    // Create a soft two-tone chime on the user's click (no external audio file needed).
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const context = new AudioContext();
      const now = context.currentTime;
      [880, 1320].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, now);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(index === 0 ? 0.12 : 0.055, now + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now);
        oscillator.stop(now + 1.08);
      });
      window.setTimeout(() => context.close(), 1300);
    } catch {}
  };

  const enableSound = () => {
    setSoundReady(true);
    setMuted(false);
    ringBell();
  };

  const scrollToStories = () => {
    ringBell();
    window.scrollTo({ top: window.innerHeight * 0.82, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    ringBell();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main>
      <header className="site-header">
        <button className="wordmark" onClick={scrollToTop} aria-label="Saarthi home">
          <span>SAARTHI</span>
          <small>TRANS-HIMALAYAN JOURNEYS</small>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={scrollToStories}>EXPLORE</button>
          <a href="#about" onClick={ringBell}>ABOUT</a>
          <button onClick={() => { ringBell(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>SIGN IN</button>
        </nav>
        <button className="sound-toggle" onClick={() => { if (muted) enableSound(); else setMuted(true); }} aria-label={muted ? 'Enable sound' : 'Mute videos'}>
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          <span>{muted ? 'SOUND OFF' : 'SOUND ON'}</span>
        </button>
      </header>

      <section className="story-scroll" ref={scrollTrack} id="stories">
        <div className="sticky-stage">
          <VideoLayer chapter={chapters[0]} opacity={firstOpacity} muted={muted} />
          <VideoLayer chapter={chapters[1]} opacity={secondOpacity} muted={muted} />

          <motion.div className="intro-copy" style={{ opacity: introOpacity }}>
            <p className="eyebrow">TRAVEL IS MORE THAN THE DESTINATION</p>
            <h1>Find your way.<br /><em>Feel everything.</em></h1>
            <p className="intro-subtitle">Discover places. Find your people. Experience the extraordinary.</p>
            <button className="explore-button" onClick={scrollToStories}>
              <span>EXPLORE JOURNEYS</span><ArrowUpRight size={16} />
            </button>
          </motion.div>

          <motion.div className="chapter-copy chapter-one" style={{ opacity: firstTextOpacity, y: firstTextY }}>
            <span className="chapter-label">{chapters[0].label}</span>
            <h2>“{chapters[0].quote}”</h2>
            <p className="attribution">~ {chapters[0].author}</p>
          </motion.div>

          <motion.div className="chapter-copy chapter-two" style={{ opacity: secondTextOpacity, y: secondTextY }}>
            <span className="chapter-label">{chapters[1].label}</span>
            <h2>“{chapters[1].quote}”</h2>
          </motion.div>

          <div className="bottom-meta">
            <span>SAARTHI — YOUR JOURNEY, YOUR WAY.</span>
            <span className="chapter-counter">0{active + 1} <i>/</i> 02</span>
          </div>
          <button className="scroll-cue" onClick={() => {
            ringBell();
            window.scrollTo({ top: window.innerHeight * (active === 0 ? 1 : 2), behavior: 'smooth' });
          }}>
            <span>{active === 0 ? 'SCROLL TO DISCOVER' : 'KEEP EXPLORING'}</span>
            <ArrowDown size={15} />
          </button>
        </div>
      </section>

      <section className="after-story" id="about">
        <div>
          <p className="eyebrow dark">THE SAARTHI WAY</p>
          <h2>Not just places.<br /><em>Stories worth living.</em></h2>
          <p>Discover destinations that match your spirit, shape journeys around your interests, and experience the world through the people who call it home.</p>
          <button className="text-link" onClick={scrollToTop}>BACK TO THE JOURNEY <ArrowUpRight size={15} /></button>
        </div>
        <span className="after-mark">S.</span>
      </section>
    </main>
  );
}
