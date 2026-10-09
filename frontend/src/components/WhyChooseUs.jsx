import { motion as Motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './WhyChooseUs.css';

const features = [
  { number: '01', symbol: '✧', title: 'Expert hands. Beautiful results.', copy: 'Thoughtful beauty care from experienced professionals who take time to understand your look.', label: 'Meet your beauty team', to: '/about' },
  { number: '02', symbol: '◷', title: 'Your moment, made simple.', copy: 'Explore treatments and book an appointment online. A little self-care fits beautifully into your day.', label: 'Find your appointment', to: '/book-appointment' },
  { number: '03', symbol: '♡', title: 'A little luxury. All for you.', copy: 'Personal attention, a welcoming space, and those finishing touches that make you feel special.', label: 'Explore our treatments', to: '/services' },
];

export default function WhyChooseUs() {
  const reduced = useReducedMotion();
  const reveal = (delay = 0) => ({ initial: reduced ? false : { opacity: 0, y: 25 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .15 }, transition: { duration: .6, delay } });
  return <section className="why-section" aria-labelledby="why-title"><div className="why-wrap">
    <Motion.div className="why-stats" {...reveal()}><div className="why-stats-intro"><span className="why-kicker">THE PSR TOUCH</span><p>Little details.<br /><em>Lasting impressions.</em></p></div>{[
      ['10+', 'Years of experience'], ['100+', 'Happy clients'], ['20+', 'Beauty services'], ['90+%', 'Satisfaction rate'],
    ].map(([value, label]) => <div className="why-stat" key={label}><strong>{value}</strong><span>{label}</span></div>)}</Motion.div>
    <div className="why-layout">
      <Motion.div className="why-visual why-artwork" {...reveal()}>
        <div className="why-art-halo" aria-hidden="true" />
        <span className="why-art-label">THE ART OF FEELING BEAUTIFUL</span>
        <svg className="why-botanical" viewBox="0 0 400 540" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M280 490C230 390 270 260 205 155M251 408C211 394 170 375 166 330C210 331 244 357 251 408ZM245 342C290 334 328 305 332 266C286 268 256 295 245 342ZM243 280C199 268 177 238 181 204C221 214 241 245 243 280ZM224 218C258 204 281 179 279 151C244 159 224 186 224 218Z" />
            <path d="M205 155C173 162 140 140 151 114C126 90 147 61 177 74C177 38 213 35 226 65C248 43 279 61 268 89C300 101 285 135 257 135C254 165 218 178 205 155Z" />
            <path d="M207 133C176 143 169 110 184 95C191 71 220 80 223 94C247 91 252 119 233 130C224 147 207 147 207 133Z" />
            <path d="M205 155C193 136 204 118 216 113M280 490C312 466 325 440 327 414M312 451C286 446 275 426 276 409C300 414 313 428 312 451" />
          </g>
        </svg>
        <div className="why-official-logo"><img src="/psrr.jpg" alt="PSR Makeovers logo" width="230" height="230" loading="lazy" /></div>
        <span className="why-art-spark why-art-spark-one" aria-hidden="true">✧</span><span className="why-art-spark why-art-spark-two" aria-hidden="true">✧</span>
        <div className="why-floating-note why-note-top"><span aria-hidden="true">♡</span><div><strong>Made personal</strong><small>Your look. Your beautiful.</small></div></div>
        <div className="why-floating-note why-note-bottom"><span aria-hidden="true">✧</span><div><strong>The finishing touch</strong><small>Care in every little detail.</small></div></div>
        <div className="why-art-footer"><span>A LITTLE CARE GOES A LONG WAY</span><p>Find your glow.<br /><em>Feel like yourself.</em></p></div>
      </Motion.div>
      <div className="why-content"><Motion.header {...reveal(.1)}><span className="why-kicker">WHY CHOOSE PSR MAKEOVERS</span><h2 id="why-title">Not just a new look.<br /><em>A whole new feeling.</em></h2><p>From your first hello to the final mirror moment, we make every detail feel personal.</p></Motion.header><div className="why-features">{features.map((feature, index) => <Motion.article className="why-feature" key={feature.number} {...reveal(index * .1)}><span className="why-feature-icon" aria-hidden="true">{feature.symbol}</span><div><span className="why-feature-number">{feature.number} / THE DIFFERENCE</span><h3>{feature.title}</h3><p>{feature.copy}</p><Link to={feature.to}>{feature.label}<span aria-hidden="true">↗</span></Link></div></Motion.article>)}</div></div>
    </div>
  </div></section>;
}

