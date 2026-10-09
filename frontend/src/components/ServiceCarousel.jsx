import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { serviceImage, recoverServiceImage } from '../serviceImages';

export default function ServiceCarousel({ services, label = 'Featured services' }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(query.matches);
    const visibility = () => setHidden(document.hidden);
    query.addEventListener('change', update);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      query.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  const active = services.length ? index % services.length : 0;
  const playing = !paused && !hovered && !focused && !hidden && !reducedMotion;
  useEffect(() => {
    if (!playing || services.length < 2) return;
    const timer = window.setTimeout(() => setIndex(active + 1), 5000);
    return () => window.clearTimeout(timer);
  }, [active, index, playing, services.length]);
  if (!services.length) return null;
  const move = (step) => setIndex((active + step + services.length) % services.length);
  return (
    <section className="service-carousel" aria-label={label} aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="carousel-window">
        <div className="carousel-track" style={{ transform: 'translateX(-' + active * 100 + '%)' }}>
          {services.map((service, slideIndex) => (
            <article key={service.id ?? service.name} className="carousel-slide" inert={slideIndex !== active}
              aria-hidden={slideIndex !== active} aria-roledescription="slide" aria-label={(slideIndex + 1) + ' of ' + services.length}>
              <div className="carousel-art" aria-hidden="true">
                <img src={serviceImage(service)}
                  alt="" onError={(event) => recoverServiceImage(event, service)} />
                
                <span className="carousel-art-label">PSR / BEAUTY & CARE</span>
              </div>
              <div className="carousel-copy">
                <span className="carousel-eyebrow">{service.category || 'The PSR experience'}</span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                {service.price != null && <div className="carousel-price">NPR {Number(service.price).toLocaleString('en-NP')}<span> / session{service.duration ? ' · ' + service.duration + ' min' : ''}</span></div>}
                <Link className="carousel-book" to="/book-appointment" state={service.id ? { serviceId: service.id } : undefined}>Book your experience <span aria-hidden="true">↗</span></Link>
                <Link className="carousel-explore" to="/services">Explore all services →</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
      {services.length > 1 && <div className="carousel-controls">
        <span className="carousel-count" aria-live={playing ? 'off' : 'polite'}>{String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
        <div className="carousel-dots">{services.map((service, slideIndex) => <button key={service.id ?? service.name}
          className={'carousel-dot' + (active === slideIndex ? ' is-active' : '')}
          aria-label={'Show ' + service.name} aria-current={active === slideIndex ? 'true' : undefined}
          onClick={() => setIndex(slideIndex)} />)}</div>
        <div className="carousel-actions">
          {!reducedMotion && <button onClick={() => setPaused(!paused)} aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>{paused ? 'Play' : 'Pause'}</button>}
          <button onClick={() => move(-1)} aria-label="Previous service">←</button>
          <button onClick={() => move(1)} aria-label="Next service">→</button>
        </div>
      </div>}
    </section>
  );
}

