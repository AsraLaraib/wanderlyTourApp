// Footer — site-wide footer with company info, links, destinations, and contact.
import { Link } from 'react-router-dom';
import { Compass, Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { destinations } from '../data/destinations';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/tours', label: 'Tours' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-w py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand + description */}
          <div>
            <Link to="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-500">
                <Compass className="text-white" size={22} />
              </div>
              <span className="text-xl font-extrabold text-white">Wanderly</span>
            </Link>
            <p className="text-sm leading-relaxed text-navy-300">
              Wanderly is a modern travel company dedicated to crafting unforgettable journeys.
              From the peaks of Pakistan to the skylines of the Gulf, we plan every detail so you
              can simply enjoy the adventure.
            </p>
            {/* Social icons */}
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-navy-300 transition-colors hover:bg-accent-500 hover:text-white"
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-navy-300 transition-colors hover:text-accent-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular destinations */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Popular Destinations</h3>
            <ul className="space-y-2.5">
              {destinations.slice(0, 6).map((d) => (
                <li key={d.id}>
                  <Link to="/destinations" className="text-sm text-navy-300 transition-colors hover:text-accent-400">
                    {d.name}, {d.country}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Get in Touch</h3>
            <ul className="space-y-3 text-sm text-navy-300">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent-400" />
                <span>123 Adventure Plaza, Islamabad, Pakistan</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="shrink-0 text-accent-400" />
                <a href="tel:+925112345678" className="hover:text-accent-400">+92 51 1234 5678</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="shrink-0 text-accent-400" />
                <a href="mailto:hello@wanderly.com" className="hover:text-accent-400">hello@wanderly.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-navy-800">
        <div className="container-w py-5 text-center text-sm text-navy-400">
          © {new Date().getFullYear()} Wanderly. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
