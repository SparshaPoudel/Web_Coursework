const About = () => {
  // Team members data
  const teamMembers = [
    {
      name: 'Kamala Sapkota',
      role: 'Senior Beautician',
      experience: '10+ years',
      specialty: 'Nail Art & Beauty Services',
      image: 'http://localhost:5000/uploads/kamala.jpg'
    },
    {
      name: 'Rujika Sapkota',
      role: 'Professional Makeup Artist',
      experience: '8+ years',
      specialty: 'Bridal & Special Occasion Makeup',
      image: 'http://localhost:5000/uploads/rujika.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About PSR Makeovers</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in beauty and wellness for over a decade
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2012, PSR Makeovers has been at the forefront of beauty and wellness services, 
                providing exceptional care and professional expertise to our valued clients throughout Nepal.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                What started as a small salon has grown into one of the most trusted names in beauty care, 
                known for our unwavering commitment to quality, hygiene, and customer satisfaction.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Our mission is to enhance your natural beauty while providing a relaxing and luxurious 
                experience that leaves you feeling confident, refreshed, and rejuvenated.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 p-10 rounded-2xl shadow-xl border border-pink-100">
              <div className="text-6xl mb-6">✨</div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Choose Us?</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-pink-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">Professional and certified beauticians with years of expertise</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-pink-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">Premium quality products from trusted brands</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-pink-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">Hygienic and fully sanitized environment</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-pink-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">Competitive and transparent pricing</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-6 h-6 text-pink-500 mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-lg">Convenient online booking system</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The principles that guide everything we do at PSR Makeovers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-pink-100">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Quality Excellence</h3>
              <p className="text-gray-600 leading-relaxed">
                We never compromise on quality, using only the best products and latest techniques to ensure outstanding results.
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Personalized Care</h3>
              <p className="text-gray-600 leading-relaxed">
                Every client receives individualized attention with treatments customized to their unique needs and preferences.
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-pink-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-pink-100">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                We continuously stay updated with the latest trends and advanced techniques in beauty and wellness care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Expert Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our experienced professionals are dedicated to making you look and feel your absolute best
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
                <div className="relative">
                  <div className="w-full h-80 bg-gradient-to-br from-pink-100 to-purple-100 overflow-hidden flex items-center justify-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        const initials = member.name.split(' ').map(n => n[0]).join('');
                        const fallbackDiv = document.createElement('div');
                        fallbackDiv.className = 'w-full h-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center';
                        fallbackDiv.innerHTML = `<span class="text-6xl text-white font-bold">${initials}</span>`;
                        e.target.parentElement.appendChild(fallbackDiv);
                      }}
                    />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                    <div className="inline-block bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-pink-600 font-semibold text-sm">{member.experience} Experience</span>
                    </div>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{member.name}</h3>
                  <p className="text-pink-600 font-semibold text-lg mb-3">{member.role}</p>
                  <div className="flex items-start mb-4">
                    <svg className="w-5 h-5 text-purple-500 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <p className="text-gray-600">{member.specialty}</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 italic">
                      Dedicated to providing exceptional service and making every client feel beautiful and confident
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Experience PSR Makeovers?</h2>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
            Book your appointment today and discover why we're the preferred choice for beauty and wellness in Kathmandu.
          </p>
          <a
            href="/book-appointment"
            className="inline-block bg-white text-pink-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-pink-50 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 transform"
          >
            Book Your Appointment Now
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;