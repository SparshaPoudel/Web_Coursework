import { useEffect, useState } from 'react';
import { serviceFallback } from '../serviceImages';

const images = ['Hair Styling', 'Facial Care', 'Nail Care', 'Makeup'].map(name => serviceFallback({ name }));

export default function HeroBackground({ photos = images }) {
  const [slide, setSlide] = useState({ index: 0, animate: true });
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReducedMotion(media.matches);
    const visibility = () => setHidden(document.hidden);
    media.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  useEffect(() => {
    if (paused || hidden || reducedMotion || slide.index === photos.length) return;
    const timer = window.setTimeout(() => setSlide({ index: slide.index + 1, animate: true }), 6000);
    return () => window.clearTimeout(timer);
  }, [slide.index, paused, hidden, reducedMotion, photos.length]);

  return (
    <>
      <div className="hero-background" aria-hidden="true">
        <div className="hero-image-track"
          style={{ transform: 'translateX(-' + slide.index * 100 + '%)', transition: slide.animate && !reducedMotion ? undefined : 'none' }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && slide.index === photos.length) setSlide({ index: 0, animate: false });
          }}>
          {[...photos, photos[0]].map((src, index) => <img key={index} src={src} alt="" fetchPriority={index === 0 ? 'high' : 'auto'} draggable="false" />)}
        </div>
        <div className="hero-image-overlay" />
      </div>
      {!reducedMotion && <button className="hero-background-control" onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Play background slideshow' : 'Pause background slideshow'}>
        <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span> {paused ? 'Play photos' : 'Pause photos'}
      </button>}
    </>
  );
}
