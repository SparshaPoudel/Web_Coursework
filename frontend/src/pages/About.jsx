const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-pink-500 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About PSR Makeovers</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Your trusted partner in beauty and wellness for over a decade
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-4">
                Founded in 2012, PSR Makeovers has been at the forefront of beauty and wellness services, 
                providing exceptional care and professional expertise to our valued clients.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                What started as a small salon has grown into one of the most trusted names in beauty care, 
                known for our commitment to quality, hygiene, and customer satisfaction.
              </p>
              <p className="text-lg text-gray-600">
                Our mission is to enhance your natural beauty while providing a relaxing and luxurious 
                experience that leaves you feeling confident and rejuvenated.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 p-8 rounded-lg">
              <div className="text-6xl mb-4">✨</div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Why Choose Us?</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center">
                  <span className="text-pink-500 mr-2">✓</span>
                  Professional and certified beauticians
                </li>
                <li className="flex items-center">
                  <span className="text-pink-500 mr-2">✓</span>
                  Premium quality products
                </li>
                <li className="flex items-center">
                  <span className="text-pink-500 mr-2">✓</span>
                  Hygienic and sanitized environment
                </li>
                <li className="flex items-center">
                  <span className="text-pink-500 mr-2">✓</span>
                  Affordable pricing
                </li>
                <li className="flex items-center">
                  <span className="text-pink-500 mr-2">✓</span>
                  Convenient online booking
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at PSR Makeovers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality</h3>
              <p className="text-gray-600">
                We never compromise on quality, using only the best products and techniques.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Care</h3>
              <p className="text-gray-600">
                Every client is treated with personalized care and attention to detail.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-gray-600">
                We stay updated with the latest trends and techniques in beauty care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our experienced professionals are dedicated to making you look and feel your best
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Priya Sharma',
                role: 'Senior Beautician',
                experience: '8+ years',
                specialty: 'Hair Styling & Makeup'
              },
              {
                name: 'Sarah Johnson',
                role: 'Facial Specialist',
                experience: '6+ years',
                specialty: 'Skin Care & Facials'
              },
              {
                name: 'Maria Garcia',
                role: 'Nail Artist',
                experience: '5+ years',
                specialty: 'Manicure & Pedicure'
              }
            ].map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl text-white font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-pink-600 font-medium mb-2">{member.role}</p>
                <p className="text-gray-600 text-sm mb-2">{member.experience} experience</p>
                <p className="text-gray-500 text-sm">{member.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience PSR Makeovers?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Book your appointment today and discover why we're the preferred choice for beauty and wellness.
          </p>
          <a
            href="/book-appointment"
            className="bg-white text-pink-600 px-8 py-3 rounded-lg font-semibold hover:bg-pink-100 transition-colors"
          >
            Book Appointment
          </a>
        </div>
      </section>
    </div>
  );
};

export default About; 