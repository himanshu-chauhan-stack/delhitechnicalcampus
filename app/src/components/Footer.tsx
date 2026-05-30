import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dtc-gray pt-12 pb-4">
      <div className="section-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">
          {/* Column 1: About DTC */}
          <div>
            <h4 className="text-dtc-orange font-serif text-lg mb-4">About DTC</h4>
            <img
              src="/assets/dtc-logo.png"
              alt="DTC Logo"
              className="h-14 w-14 object-contain mb-3"
            />
            <h5 className="font-medium text-dtc-navy mb-2">Follow DTC</h5>
            <div className="flex items-center gap-3">
              {['Facebook', 'Instagram', 'YouTube', 'LinkedIn'].map((social) => (
                <span
                  key={social}
                  className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-dtc-navy hover:bg-dtc-orange hover:text-white transition-colors cursor-pointer shadow-sm"
                >
                  {social === 'Facebook' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  )}
                  {social === 'Instagram' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  )}
                  {social === 'YouTube' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  )}
                  {social === 'LinkedIn' && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Important Links */}
          <div>
            <h4 className="text-dtc-orange font-serif text-lg mb-4">Important Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Pay Fees Online', href: 'https://dtc.digiicampus.com/V2/#/home' },
                { label: 'Career', href: '/about' },
                { label: 'Alumni', href: '#' },
                { label: 'Grievance', href: '/about' },
                { label: 'Blogs', href: '/about' },
              ].map((link) => (
                <li key={link.label}>
                  {link.href.startsWith('http') ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-dtc-text hover:text-dtc-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.href}
                      className="text-sm text-dtc-text hover:text-dtc-orange transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-dtc-orange font-serif text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-dtc-text">
                <Phone className="w-4 h-4 text-dtc-orange" />
                <a href="tel:9205752300" className="hover:text-dtc-orange transition-colors">
                  9205752300
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-dtc-text">
                <Mail className="w-4 h-4 text-dtc-orange" />
                <a
                  href="mailto:info@delhitechnicalcampus.ac.in"
                  className="hover:text-dtc-orange transition-colors"
                >
                  info@delhitechnicalcampus.ac.in
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-dtc-text">
                <MapPin className="w-4 h-4 text-dtc-orange flex-shrink-0 mt-0.5" />
                <span>28/1, Knowledge Park-III, Greater Noida - 201306 (U.P.)</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Map */}
          <div>
            <h4 className="text-dtc-orange font-serif text-lg mb-4">Location</h4>
            <div className="rounded-lg overflow-hidden shadow-md bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3507.1234567890123!2d77.12345678901234!3d28.123456789012345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA3JzI0LjQiTiA3N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DTC Location"
                className="grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-gray-200 pt-4 text-center">
          <p className="text-sm text-dtc-muted">
            &copy; {new Date().getFullYear()} All rights reserved{' '}
            <span className="text-dtc-orange font-medium">Delhi Technical Campus</span>
            {' '}| Powered by{' '}
            <a href="#" className="hover:text-dtc-orange transition-colors">
              Hiccup Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
