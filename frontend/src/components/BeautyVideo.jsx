import { useReducedMotion } from 'framer-motion';

export default function BeautyVideo() {
  const reducedMotion = useReducedMotion();
  return <div className="beauty-film">
    <video key={reducedMotion ? 'still' : 'play'} autoPlay={!reducedMotion} muted loop playsInline controls preload="metadata" aria-label="Beauty portrait film" >
      <source src="/media/beauty-portrait.mp4" type="video/mp4" />
      Your browser does not support this video.
    </video>
    <div className="beauty-film-caption"><span>A MOMENT TO SHINE</span><p>Beauty in motion.</p></div>
  </div>;
}
