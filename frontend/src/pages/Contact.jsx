import { useState } from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './Contact.css';

const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=27.6900651%2C85.2694341&query_place_id=ChIJlcS9PgAj6zkRFnJ073qePFA';
const directionsUrl = 'https://www.google.com/maps/dir/?api=1&destination=27.6900651%2C85.2694341&destination_place_id=ChIJlcS9PgAj6zkRFnJ073qePFA';

function Icon({ type }) {
  const paths = { phone: 'M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3l2 5-2 2a16 16 0 0 0 6 6l2-2 5 2.9Z', mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7', pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2' };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[type]} /></svg>;
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [prepared, setPrepared] = useState(false);
  const reducedMotion = useReducedMotion();
  const reveal = (delay = 0) => ({ initial: reducedMotion ? false : { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .1 }, transition: { duration: .6, delay } });
  const change = (event) => { setForm({ ...form, [event.target.name]: event.target.value }); setPrepared(false); };
  const submit = (event) => {
    event.preventDefault();
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    window.location.href = `mailto:info@psrmakeovers.com?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  };

  return <div className="contact-page">
    <section className="contact-hero contact-wrap">
      <Motion.div {...reveal()}><span className="contact-eyebrow">WE’D LOVE TO HEAR FROM YOU</span><h1>Let’s talk about<br /><em>your next glow.</em></h1><p>A question, a special occasion, or a little time for yourself?<br className="contact-desktop-break" /> We’re here to help you plan your visit.</p></Motion.div>
      <Motion.div className="contact-hero-note" {...reveal(.1)}><span aria-hidden="true">✧</span><p>Good beauty begins<br />with a conversation.</p><a href="#contact-message">Say hello <span aria-hidden="true">↓</span></a></Motion.div>
    </section>
    <section className="contact-wrap contact-cards" aria-label="Ways to contact us">
      {[
        { icon: 'phone', title: 'Give us a call', copy: 'For a quick question or to plan your visit.', label: '+977 980-8043611', href: 'tel:+9779808043611' },
        { icon: 'mail', title: 'Drop us a note', copy: 'Tell us what you have in mind.', label: 'info@psrmakeovers.com', href: 'mailto:info@psrmakeovers.com' },
        { icon: 'pin', title: 'Come say hello', copy: 'Naikap, Kathmandu, Nepal', label: 'Get directions ↗', href: directionsUrl, external: true },
      ].map((item, index) => <Motion.article className="contact-card" key={item.title} {...reveal(index * .08)}><span className="contact-icon"><Icon type={item.icon} /></span><h2>{item.title}</h2><p>{item.copy}</p><a href={item.href} {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{item.label}</a></Motion.article>)}
    </section>
    <section className="contact-main contact-wrap" id="contact-message">
      <Motion.aside className="contact-details" {...reveal()}><span className="contact-eyebrow">A MOMENT, JUST FOR YOU</span><h2>Make room for<br /><em>a little self-care.</em></h2><p>From everyday beauty care to bridal and occasion makeup, let’s find the right service for you.</p><Link className="contact-button" to="/book-appointment">Book an appointment <span aria-hidden="true">↗</span></Link>
        <div className="contact-hours"><div className="contact-hours-title"><Icon type="clock" /><h3>Our opening hours</h3></div><dl><div><dt>Monday – Friday</dt><dd>9:00 AM – 8:00 PM</dd></div><div><dt>Saturday</dt><dd>9:00 AM – 6:00 PM</dd></div><div><dt>Sunday</dt><dd>10:00 AM – 4:00 PM</dd></div></dl><p>Planning a special occasion? Call us to confirm availability.</p></div>
        <div className="contact-booking-note"><span className="contact-eyebrow">BOOKING ENQUIRIES</span><a href="mailto:bookings@psrmakeovers.com">bookings@psrmakeovers.com ↗</a></div>
      </Motion.aside>
      <Motion.div className="contact-form-card" {...reveal(.1)}><span className="contact-eyebrow">LET’S START A CONVERSATION</span><h2>Send a little hello.</h2><p className="contact-form-intro">Tell us how we can help. All fields are required.</p>
        <form onSubmit={submit}><div className="contact-form-row"><div><label htmlFor="contact-name">Your name</label><input id="contact-name" name="name" autoComplete="name" placeholder="Full name" required maxLength={100} value={form.name} onChange={change} /></div><div><label htmlFor="contact-email">Email address</label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} value={form.email} onChange={change} /></div></div><div><label htmlFor="contact-subject">What’s on your mind?</label><input id="contact-subject" name="subject" placeholder="Services, bridal makeup, or something else…" required maxLength={150} value={form.subject} onChange={change} /></div><div><label htmlFor="contact-body">Your message</label><textarea id="contact-body" name="message" rows={5} placeholder="Share a few details about what you’re looking for…" required maxLength={2000} value={form.message} onChange={change} /></div><p className="contact-form-help">This opens a draft in your email app. Review it and send it from there.</p><button className="contact-button" type="submit">Prepare email <span aria-hidden="true">↗</span></button>{prepared && <p className="contact-form-status" role="status">Your email draft is ready to open. If no email app opened, email info@psrmakeovers.com or call us. Your message hasn’t been sent yet.</p>}</form>
      </Motion.div>
    </section>
    <section className="contact-location-section"><div className="contact-wrap"><Motion.div className="contact-location-heading" {...reveal()}><div><span className="contact-eyebrow">FIND YOUR WAY TO US</span><h2>A warm welcome<br /><em>waits in Naikap.</em></h2></div><div><p>PSR Makeovers<br />Naikap, Kathmandu, Nepal</p><a className="contact-text-link" href={directionsUrl} target="_blank" rel="noopener noreferrer">Get directions ↗</a></div></Motion.div><Motion.div className="contact-map" {...reveal(.1)}><iframe title="PSR Makeovers exact location in Naikap" src="https://maps.google.com/maps?q=27.6900651,85.2694341&z=17&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /><div><span>● &nbsp; PSR Makeovers · Naikap</span><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></div></Motion.div></div></section>
  </div>;
}
