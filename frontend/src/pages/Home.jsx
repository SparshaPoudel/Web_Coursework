import { Link } from 'react-router-dom';
import { serviceFallback } from '../serviceImages';
import ServiceCarousel from '../components/ServiceCarousel';
import BeautyVideo from '../components/BeautyVideo';
import WhyChooseUs from '../components/WhyChooseUs';
const featuredServices = [
 { name: 'Hair Styling', category: 'A fresh perspective', description: 'From a signature cut to a beautiful new colour, find a look that feels effortlessly you.' },
 { name: 'Facial Care', category: 'Your moment to glow', description: 'Unwind with rejuvenating facials and personalised skincare for a fresh, radiant complexion.' },
 { name: 'Nail Care', category: 'Beauty in the details', description: 'Polished manicures, relaxing pedicures and expressive nail art, finished with care.' },
 { name: 'Makeup', category: 'For your special moments', description: 'Thoughtful bridal and occasion makeup that brings out your natural beauty.' },
];

const Home = () => {
  return (
    <div className="min-h-screen home-page">
      {/* Hero with softly overlaid sliding photography */}
      <section className="hero-section relative bg-gradient-to-br from-stone-100 via-white to-stone-100 text-stone-800 overflow-hidden">

        <div className="hero-content relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="text-center home-hero-copy">
            <div className="inline-block mb-6">
              <span className="bg-pink-600/30 backdrop-blur-sm text-pink-300 px-6 py-2 rounded-full text-sm font-semibold border border-pink-500/50">
                Beauty & wellness Â· Kathmandu
              </span>
            </div>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8 leading-tight">
              Welcome to<br />
              <span className="bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 bg-clip-text text-transparent">
                PSR Makeovers
              </span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              Transform your beauty with our premium salon services.<br />
              Experience luxury, professionalism, and stunning results.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/services"
                className="group w-full sm:w-auto bg-pink-600 text-white px-10 py-5 rounded-xl font-bold text-lg hover:bg-pink-700 transition-all duration-300 text-center shadow-2xl shadow-stone-300/30 hover:shadow-stone-300/30 hover:-translate-y-1 transform"
              >
                <span className="flex items-center justify-center">
                  View Services
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link
                to="/book-appointment"
                className="group w-full sm:w-auto border-3 border-pink-500 bg-pink-500/10 backdrop-blur-sm text-pink-300 px-10 py-5 rounded-xl font-bold text-lg hover:bg-pink-600 hover:text-white transition-all duration-300 text-center shadow-xl hover:-translate-y-1 transform"
              >
                <span className="flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Book Appointment
                </span>
              </Link>
            </div>
          </div>
          <BeautyVideo />
        </div>

        {/* Wave Bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f5f5f4"/>
          </svg>
        </div>
      </section>

      <WhyChooseUs />

      {/* Services Preview */}
      <section className="services-section py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-pink-600 font-semibold text-sm uppercase tracking-wide">Our Services</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 mt-3">
              Popular Services
            </h2>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
              Discover our comprehensive range of beauty and wellness services designed to enhance your natural beauty
            </p>
          </div>

          <ServiceCarousel services={featuredServices.map(service => ({ ...service, image: serviceFallback(service) }))} />

          <div className="text-center mt-16">
            <Link
              to="/services"
              className="inline-block bg-gradient-to-r from-pink-600 to-pink-700 text-white px-12 py-5 rounded-xl font-bold text-lg hover:from-pink-700 hover:to-pink-800 transition-all duration-300 shadow-2xl shadow-stone-300/30 hover:shadow-stone-300/30 hover:-translate-y-1 transform"
            >
              <span className="flex items-center justify-center">
                Explore All Services
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-pink-500 font-semibold text-sm uppercase tracking-wide">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6 mt-3">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Absolutely amazing experience! The staff is so professional and the results exceeded my expectations. I'll definitely be coming back!",
                name: "Sparkle Poudel",
                rating: 5
              },
              {
                text: "Best salon in Kathmandu! The attention to detail and customer service is outstanding. Highly recommend PSR Makeovers to everyone.",
                name: "Seema Sapkota",
                rating: 5
              },
              {
                text: "I had my bridal makeup done here and it was perfect! They really understood what I wanted and made me feel like a princess.",
                name: "Ritika Pathak",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="testimonial-card bg-gradient-to-br from-stone-100 to-white p-8 rounded-2xl shadow-lg shadow-stone-300/30 hover:shadow-stone-300/30 transition-all duration-300 border border-pink-500/20">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-pink-500 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-stone-600 mb-6 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-stone-800">{testimonial.name}</p>
                    <p className="text-sm text-stone-600">Verified Client</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="booking-section relative bg-gradient-to-r from-stone-100 via-white to-stone-100 text-stone-800 py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Ready to Transform Your Look?
          </h2>
          <p className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
            Book your appointment today and experience the PSR Makeovers difference. Your journey to beauty starts here.
          </p>
          <Link
            to="/book-appointment"
            className="inline-block bg-pink-600 text-white px-12 py-5 rounded-xl font-bold text-lg hover:bg-pink-700 transition-all duration-300 shadow-2xl shadow-stone-300/30 hover:shadow-stone-300/30 hover:-translate-y-1 transform"
          >
            <span className="flex items-center justify-center">
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Book Your Appointment Now
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

