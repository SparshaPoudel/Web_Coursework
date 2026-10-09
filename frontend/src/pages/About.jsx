import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './About.css';
import HeroBackground from '../components/HeroBackground';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=27.6900651%2C85.2694341&query_place_id=ChIJlcS9PgAj6zkRFnJ073qePFA';
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=27.6900651%2C85.2694341&destination_place_id=ChIJlcS9PgAj6zkRFnJ073qePFA';

export default function About() {
  const reducedMotion = useReducedMotion();
  const reveal = (delay = 0) => ({ initial: reducedMotion ? false : { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] } });
  return <div className="about-page">
    <section className="about-hero about-wrap">
      <Motion.div className="about-hero-copy" {...reveal()}>
        <span className="about-eyebrow">THE PEOPLE BEHIND YOUR GLOW</span>
        <h1>A little care.<br />A little artistry.<br /><em>All about you.</em></h1>
        <p>Welcome to PSR Makeovers. A space for beauty, confidence, and a little time just for yourself — right here in Naikap.</p>
        <div className="about-actions"><Link className="about-button" to="/book-appointment">Book your moment <span aria-hidden="true">↗</span></Link><a className="about-text-link" href="#our-story">Get to know us ↓</a></div>
        <div className="about-hero-note">✧ &nbsp; Personal attention. Thoughtful beauty.</div>
      </Motion.div>
      <Motion.div className="about-hero-art" {...reveal(0.15)}>
        <HeroBackground photos={['/uploads/rujika.jpg', '/images/services/service-1754318056426-70480230.webp', '/images/services/service-1754317787115-32108140.jpg']} />
        <div className="about-image-caption"><span>BEAUTY, WITH PERSONALITY</span><p>Your glow. Our craft.</p></div>
        <div className="about-art-stamp about-logo-stamp"><img src="/psrr.jpg" alt="PSR Makeovers logo" width="90" height="90" /></div>
      </Motion.div>
    </section>
    <div className="about-ribbon"><span>BEAUTY WITH CARE</span><span aria-hidden="true">✧</span><span>ARTISTRY WITH HEART</span><span aria-hidden="true">✧</span><span>CONFIDENCE THAT STAYS</span></div>
    <section id="our-story" className="about-story about-wrap">
      <Motion.div {...reveal()}><span className="about-eyebrow">01 / OUR STORY</span><h2>More than a makeover.<br /><em>A moment for you.</em></h2></Motion.div>
      <Motion.div className="about-story-copy" {...reveal(0.1)}><p>Beauty is personal. So is the way we care for you. At PSR Makeovers, we bring together experience, creativity, and a welcoming approach to help you feel comfortable in your own skin.</p><p>From everyday beauty rituals to the occasions you’ll remember forever, we take time to understand your style and create a look that feels like you.</p><Link className="about-text-link" to="/services">Discover our services ↗</Link></Motion.div>
    </section>
    <section className="about-values-section"><div className="about-wrap">
      <Motion.div className="about-section-heading" {...reveal()}><div><span className="about-eyebrow">02 / THE PSR WAY</span><h2>Good beauty starts<br />with <em>good care.</em></h2></div><p>Small details. Thoughtful choices.<br />A better experience, every visit.</p></Motion.div>
      <div className="about-values">{[
        ['01', 'Made personal', 'Your style, your comfort, your preferences. We listen first and tailor each treatment to you.', '♡'],
        ['02', 'Care in every detail', 'A clean, welcoming space and careful attention to hygiene, from the first step to the finishing touch.', '✧'],
        ['03', 'Artistry & experience', 'Practiced hands and a creative eye, bringing beauty expertise to everyday looks and special moments.', '✺'],
      ].map(([number, title, copy, icon], index) => <Motion.article className="about-value" key={number} {...reveal(index * 0.08)}><div className="about-value-top"><span>{number}</span><span aria-hidden="true">{icon}</span></div><h3>{title}</h3><p>{copy}</p></Motion.article>)}</div>
    </div></section>
    <section className="about-team about-wrap">
      <Motion.div className="about-section-heading" {...reveal()}><div><span className="about-eyebrow">03 / MEET THE TEAM</span><h2>The hands behind<br /><em>the finishing touch.</em></h2></div><p>Care and creativity,<br />from people who love what they do.</p></Motion.div>
      <div className="about-team-grid">{[
        { name: 'Kamala Sapkota', role: 'Senior Beautician', specialty: 'Nail art & beauty care', experience: '10+ years of experience', image: '/uploads/kamala.jpg' },
        { name: 'Rujika Sapkota', role: 'Professional Makeup Artist', specialty: 'Bridal & occasion makeup', experience: '8+ years of experience', image: '/uploads/rujika.jpg' },
      ].map((member, index) => <Motion.article className="about-team-card" key={member.name} {...reveal(index * 0.12)}><div className={`about-portrait ${index === 0 ? 'about-portrait-kamala' : ''}`}><img src={member.image} alt={member.name} loading="lazy" /><span className="about-experience">{member.experience}</span></div><div className="about-team-copy"><span className="about-eyebrow">{member.role}</span><h3>{member.name}</h3><p>{member.specialty}</p></div></Motion.article>)}</div>
    </section>
    <section className="about-visit-section" id="visit-us"><div className="about-wrap about-visit">
      <Motion.div className="about-visit-copy" {...reveal()}><span className="about-eyebrow">04 / COME SAY HELLO</span><h2>Your next beauty<br />ritual starts <em>here.</em></h2><p>Find us in Naikap. Come in for your appointment and let us take care of the details.</p><div className="about-address"><span className="about-location-icon" aria-hidden="true">⌖</span><div><h3>PSR Makeovers</h3><address>Naikap, Kathmandu, Nepal</address><a className="about-text-link" href={mapsUrl} target="_blank" rel="noopener noreferrer">View our Google Maps listing ↗</a></div></div><a className="about-button" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a><a className="about-phone" href="tel:+9779808043611">Call us · +977 980-8043611</a></Motion.div>
      <Motion.div className="about-map" {...reveal(0.1)}><iframe title="PSR Makeovers exact location in Naikap" src="https://maps.google.com/maps?q=27.6900651,85.2694341&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div className="about-map-footer"><span>● &nbsp; PSR Makeovers · Naikap</span><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Open map ↗</a></div></Motion.div>
    </div></section>
    <Motion.section className="about-cta about-wrap" {...reveal()}><span className="about-eyebrow">A LITTLE TIME FOR YOURSELF</span><h2>Leave feeling like<br /><em>your favourite you.</em></h2><Link className="about-button" to="/book-appointment">Let’s make it a date ↗</Link><p>Explore your look. Enjoy your moment.</p></Motion.section>
  </div>;
}

