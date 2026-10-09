import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import { serviceImage, recoverServiceImage } from '../serviceImages';
import ServiceCarousel from '../components/ServiceCarousel';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const categories = useMemo(() => Array.from(new Set(services.map(service => service.category)))
    .map(name => ({ name, count: services.filter(service => service.category === name).length })), [services]);
  const popularServices = useMemo(() => services.filter(service => service.is_popular).slice(0, 6), [services]);
  const filteredServices = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return services.filter(service => (selectedCategory === 'all' || service.category === selectedCategory)
      && (!query || `${service.name} ${service.description || ''} ${service.category || ''}`.toLowerCase().includes(query)));
  }, [services, selectedCategory, searchTerm]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const servicesRes = await api.get('/services');
      
      setServices(servicesRes.data);
      setError(null);
    } catch (err) {
      setError('Failed to load services. Please try again later.');
      console.error('Error fetching services:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const formatDuration = (minutes) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
    }
    return `${minutes}m`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Error Loading Services</h3>
          <p className="text-red-600 mb-6">{error}</p>
          <button
            onClick={fetchData}
            className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition-colors font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="services-page min-h-screen bg-gray-50">
      <section className="services-intro">
        <div className="services-intro-inner">
          <div className="services-intro-copy"><span className="services-intro-eyebrow">THE PSR BEAUTY MENU</span><h1>Your ritual.<br /><em>Your kind of beautiful.</em></h1><p>From a fresh everyday look to your biggest celebration, discover thoughtful treatments made for you.</p><a className="services-browse-link" href="#service-search">Find your treatment <span aria-hidden="true">↓</span></a><div className="services-intro-tags"><span>Hair & styling</span><span>Skin & self-care</span><span>Bridal & beauty</span></div></div>
          <div className="services-menu-art" aria-hidden="true"><div className="services-art-orbit" /><span className="services-art-star">✧</span><span className="services-art-label">A LITTLE TIME FOR YOU</span><div className="services-art-word">The<br /><em>beauty</em><br />edit.</div><span className="services-art-bottom">CARE · CRAFT · CONFIDENCE</span><div className="services-art-note"><span>♡</span> Find what makes you glow.</div></div>
        </div>
      </section>
      {/* Popular Services Section */}
      {popularServices.length > 0 && (
        <section className="services-popular py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="services-intro-eyebrow">THE MOST-LOVED EDIT</span><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">A few favourites, just for you.</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our most loved services chosen by our clients
              </p>
            </div>
            <ServiceCarousel services={popularServices} label="Popular services" />
          </div>
        </section>
      )}

      {/* Search and Filter Section */}
      <section className="service-filters-section" aria-label="Find a service">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="service-filters-panel">
            <div className="service-filter-heading"><div><span>YOUR NEXT BEAUTY RITUAL</span><h2>Find your perfect treatment.</h2></div><p>Search by service, treatment, or category.</p></div>
            <label className="sr-only" htmlFor="service-search">Search services</label>
            <div className="service-search-field">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <input id="service-search" type="search" placeholder="Try bridal makeup, facial, or hair styling…" value={searchTerm} onChange={handleSearchChange} aria-controls="service-results" autoComplete="off" />
              {searchTerm && <button type="button" className="service-search-clear" onClick={() => { setSearchTerm(''); document.getElementById('service-search')?.focus(); }} aria-label="Clear search">×</button>}
            </div>
            <div className="service-category-list" role="group" aria-label="Filter services by category">
              <button type="button" aria-pressed={selectedCategory === 'all'} onClick={() => handleCategoryChange('all')}>All services <span>{services.length}</span></button>
              {categories.map(category => <button type="button" key={category.name} aria-pressed={selectedCategory === category.name} onClick={() => handleCategoryChange(category.name)}>{category.name}<span>{category.count}</span></button>)}
            </div>
            <div className="service-filter-summary"><p role="status" aria-live="polite" aria-atomic="true">{filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} found{searchTerm.trim() ? ` for “${searchTerm.trim()}”` : ''}{selectedCategory !== 'all' ? ` in ${selectedCategory}` : ''}</p>{(searchTerm || selectedCategory !== 'all') && <button type="button" onClick={() => { setSearchTerm(''); setSelectedCategory('all'); }}>Reset filters ↺</button>}</div>
          </div>
        </div>
      </section>
      {/* Services Grid */}
      <section id="service-results" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === 'all' ? 'All Services' : selectedCategory}
              </h2>
              <p className="text-gray-600 mt-1">
                {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} found
                {searchTerm && ` for "${searchTerm}"`}
              </p>
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {searchTerm ? 'No services found' : 'No Services Available'}
              </h3>
              <p className="text-gray-600 text-lg mb-4">
                {searchTerm
                  ? `No services match your search "${searchTerm}". Try different keywords.`
                  : 'No services available at the moment.'
                }
              </p>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition-colors font-medium"
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredServices.map((service) => (
                <div key={service.id} className="service-card bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100 group relative">
                  {service.is_popular && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Popular
                      </span>
                    </div>
                  )}
                  <div className="relative overflow-hidden">
                    <img
                      src={serviceImage(service)}
                      alt={service.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(event) => recoverServiceImage(event, service)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-semibold text-gray-900 leading-tight">{service.name}</h3>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full ml-2 whitespace-nowrap">
                        {formatDuration(service.duration)}
                      </span>
                    </div>
                    <div className="mb-4">
                      <span className="inline-block bg-pink-100 text-pink-800 text-xs font-medium px-2 py-1 rounded-full">
                        {service.category}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">{service.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-3xl font-bold text-pink-600">NPR {Number(service.price).toLocaleString('en-NP')}</span>
                        <span className="text-sm text-gray-500 ml-2">per session</span>
                      </div>
                      <Link
                        to="/book-appointment"
                        state={{ serviceId: service.id }}
                        className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Book Your Appointment?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Choose from our wide range of services and book your appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book-appointment"
              className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-lg hover:from-pink-700 hover:to-purple-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
            >
              Book Appointment
            </Link>
            <Link
              to="/contact"
              className="border-2 border-pink-600 text-pink-600 px-8 py-4 rounded-lg hover:bg-pink-600 hover:text-white transition-all duration-300 font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services; 


