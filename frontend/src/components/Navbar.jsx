import { useState } from 'react';
import ThemeSwitcher from './ThemeSwitcher';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (await logout()) navigate('/');
  };

  return (
    <nav aria-label="Main navigation" onKeyDown={(event) => { if (event.key === 'Escape') { setIsMenuOpen(false); setIsAccountOpen(false); } }} className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <NavLink to="/" className="brand-home flex items-center space-x-2">
            <img className="brand-header-logo" src="/psrr.jpg" alt="" width="56" height="56" />
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              PSR Makeovers
            </span>
          </NavLink>

          <div className="nav-actions flex items-center gap-4">
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-5">
            <NavLink to="/" className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors">
              Home
            </NavLink>
            <NavLink to="/services" className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors">
              Services
            </NavLink>
            <NavLink to="/about" className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors">
              About
            </NavLink>
            <NavLink to="/contact" className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors">
              Contact
            </NavLink>

            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors">
                  Dashboard
                </NavLink>
                <NavLink to="/book-appointment" className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors">
                  Book Now
                </NavLink>
                
                {/* User Dropdown */}
                <div className="relative" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setIsAccountOpen(false); }}>
                  <button aria-expanded={isAccountOpen} aria-controls="account-menu" onClick={() => setIsAccountOpen(!isAccountOpen)} className="flex items-center space-x-2 text-gray-700 hover:text-pink-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>{user?.name}</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  <div id="account-menu" hidden={!isAccountOpen} onClick={() => setIsAccountOpen(false)} className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1">
                    <NavLink to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50">
                      My Profile
                    </NavLink>
                    <NavLink to="/my-bookings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50">
                      My Bookings
                    </NavLink>
                    {isAdmin && (
                      <NavLink to="/admin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50">
                        Admin Panel
                      </NavLink>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="nav-signup bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors"
                >
                  Sign Up
                </NavLink>
              </>
            )}
          </div>

          <ThemeSwitcher />

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              className="text-gray-700 hover:text-pink-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div id="mobile-menu" className="lg:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <NavLink
                to="/"
                className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/services"
                className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </NavLink>
              <NavLink
                to="/about"
                className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </NavLink>

              {isAuthenticated ? (
                <>
                  <NavLink
                    to="/dashboard"
                    className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Dashboard
                  </NavLink>
                  <NavLink
                    to="/book-appointment"
                    className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Book Now
                  </NavLink>
                  <NavLink
                    to="/profile"
                    className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    My Profile
                  </NavLink>
                  <NavLink
                    to="/my-bookings"
                    className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    My Bookings
                  </NavLink>
                  {isAdmin && (
                    <NavLink
                      to="/admin"
                      className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Admin Panel
                    </NavLink>
                  )}
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="text-left text-red-600 hover:text-red-700 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="nav-animated-link text-gray-700 hover:text-pink-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </NavLink>
                  <NavLink
                    to="/register"
                    className="nav-signup bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition-colors text-center"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </NavLink>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

