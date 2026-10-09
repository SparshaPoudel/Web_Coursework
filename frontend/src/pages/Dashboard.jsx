import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Dashboard.css';

const formatDate = value => new Date(`${String(value).slice(0, 10)}T12:00:00`).toLocaleDateString('en-NP', { day: 'numeric', month: 'short', year: 'numeric' });
const money = value => `NPR ${Number(value || 0).toLocaleString('en-NP')}`;

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/users/dashboard', { credentials: 'same-origin' });
      if (!response.ok) throw new Error('Unable to load your dashboard. Please try again.');
      setData(await response.json());
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);
  const bookings = data?.recentBookings || [];
  return <div className="dashboard-page"><div className="dashboard-wrap">
    <header className="dashboard-welcome"><div><span className="dashboard-kicker">YOUR PERSONAL BEAUTY SPACE</span><h1>Hello, {user?.name?.split(' ')[0] || 'beautiful'}.<br /><em>A little time for you.</em></h1><p>Your appointments, your favourites, your next moment of self-care.</p></div><Link className="dashboard-primary" to="/book-appointment">Book an appointment <span aria-hidden="true">↗</span></Link></header>
    {loading ? <div className="dashboard-loading" role="status"><span className="dashboard-spinner" />Getting your beauty space ready…</div> : error ? <div className="dashboard-error" role="alert"><p>{error}</p><button onClick={load}>Try again</button></div> : data && <>
      <div className="dashboard-stats">{[
        ['Total bookings', data.stats.totalBookings, 'Your journey so far', '✧'],
        ['Upcoming visits', data.stats.upcomingBookings, 'Pending & confirmed', '◷'],
        ['Completed visits', data.stats.completedBookings, 'Moments of self-care', '♡'],
      ].map(([label, value, note, icon]) => <div className="dashboard-stat" key={label}><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div><span className="dashboard-stat-icon" aria-hidden="true">{icon}</span></div>)}</div>
      <div className="dashboard-layout"><section className="dashboard-bookings" aria-labelledby="dashboard-bookings-title"><div className="dashboard-section-head"><div><span className="dashboard-kicker">YOUR APPOINTMENTS</span><h2 id="dashboard-bookings-title">Recent bookings</h2></div><Link to="/my-bookings">View all ↗</Link></div>
        {bookings.length === 0 ? <div className="dashboard-empty"><span className="dashboard-empty-art" aria-hidden="true">✧</span><h3>Your first beauty moment awaits.</h3><p>Choose a treatment you love. We’ll take care of the details.</p><Link className="dashboard-primary" to="/services">Explore treatments ↗</Link></div> : <div className="dashboard-booking-list">{bookings.map(booking => <article className="dashboard-booking" key={booking.id}><div className="dashboard-date-tile" aria-hidden="true"><strong>{String(booking.date).slice(8, 10)}</strong><span>{new Date(`${String(booking.date).slice(0,10)}T12:00:00`).toLocaleDateString('en-NP', {month:'short'})}</span></div><div className="dashboard-booking-info"><h3>{booking.service?.name || 'Beauty appointment'}</h3><p>{formatDate(booking.date)} <span aria-hidden="true">·</span> {booking.time}</p><strong>{money(booking.service?.price)}</strong></div><span className={`dashboard-status status-${booking.status}`}>{booking.status}</span></article>)}</div>}
      </section><aside className="dashboard-sidebar"><section className="dashboard-ritual"><span className="dashboard-kicker">MAKE YOUR NEXT MOMENT COUNT</span><span className="dashboard-ritual-star" aria-hidden="true">✧</span><h2>A fresh look.<br /><em>A lovely feeling.</em></h2><p>Find a little inspiration for your next visit.</p><Link to="/services">Discover our services <span aria-hidden="true">↗</span></Link></section><section className="dashboard-shortcuts"><h2>Everything you need</h2>{[
        ['My bookings', 'Manage your visits', '/my-bookings', '◷'], ['My profile', 'Keep your details up to date', '/profile', '♡'], ['Contact the salon', 'We’re here to help', '/contact', '✧'],
      ].map(([title, subtitle, to, icon]) => <Link key={to} to={to}><span aria-hidden="true">{icon}</span><div><strong>{title}</strong><small>{subtitle}</small></div><span aria-hidden="true">↗</span></Link>)}</section></aside></div>
    </>}
    <div className="dashboard-footer-note">PSR Makeovers <span aria-hidden="true">✧</span> Care in every little detail.</div>
  </div></div>;
}
