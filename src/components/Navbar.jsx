// Navbar — responsive top navigation.
// On desktop it shows inline links; on mobile it collapses into a hamburger
// menu that toggles open/closed via the `menuOpen` state variable.
import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';
import { useBooking } from './BookingContext';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/tours', label: 'Tours' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openBooking } = useBooking();
  const location = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Add a solid background once the user scrolls down a bit
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-soft backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-w flex h-16 items-center justify-between md:h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
            scrolled ? 'bg-navy-800' : 'bg-white/15 backdrop-blur-sm'
          }`}>
            <Compass className={scrolled ? 'text-white' : 'text-white'} size={22} />
          </div>
          <span className={`text-xl font-extrabold tracking-tight ${
            scrolled ? 'text-navy-800' : 'text-white'
          }`}>
            Wanderly
          </span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? scrolled ? 'text-accent-600' : 'text-accent-300'
                      : scrolled ? 'text-navy-600 hover:text-navy-800' : 'text-white/90 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop "Book Now" button */}
        <div className="hidden md:block">
          <button
            onClick={() => openBooking()}
            className="btn-primary !py-2.5"
          >
            Book Now
          </button>
        </div>

        {/* Mobile hamburger toggle */}
        <button
          className={`rounded-lg p-2 transition-colors md:hidden ${
            scrolled ? 'text-navy-800 hover:bg-navy-50' : 'text-white hover:bg-white/10'
          }`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu panel — slides down when open */}
      {menuOpen && (
        <div className="fixed inset-0 top-16 z-30 bg-navy-900/50 backdrop-blur-sm md:hidden" onClick={() => setMenuOpen(false)}>
          <div
            className="animate-slide-down bg-white p-4 shadow-card-hover"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block rounded-lg px-4 py-3 text-base font-semibold transition-colors ${
                        isActive ? 'bg-accent-50 text-accent-600' : 'text-navy-700 hover:bg-navy-50'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button
              onClick={() => { setMenuOpen(false); openBooking(); }}
              className="btn-primary !w-full mt-4"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
