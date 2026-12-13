
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ExternalLink,
  Mail,
  Code2,
} from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Testimonials', href: '/#testimonials' },
  { name: 'FAQ', href: '/#faq' },
  { name: 'Contact', href: '/#contact' },
  { name: 'Blog', href: '/blog' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);
  const [creditOpen, setCreditOpen] = useState(false);

  const creditRef = useRef(null);
  const router = useRouter();

  const emailLink =
    'mailto:sureshwork1991@gmail.com' +
    '?subject=Website%20Development%20Inquiry' +
    '&body=Hello%20StackAura,%0D%0A%0D%0A' +
    'I%20am%20interested%20in%20your%20digital%20services.%0D%0A%0D%0A' +
    'Please%20share%20your%20services,%20pricing,%20and%20timelines.%0D%0A%0D%0A' +
    'Thank%20you.';

  const whatsappLink = 'https://wa.me/96566523937';

  // Scroll detection
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close StackAura dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        creditRef.current &&
        !creditRef.current.contains(e.target)
      ) {
        setCreditOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, []);

  // Reset logo clicks
  useEffect(() => {
    if (logoClicks === 0) return;

    const timer = setTimeout(() => setLogoClicks(0), 2000);

    return () => clearTimeout(timer);
  }, [logoClicks]);

  // Triple-click logo for admin login
  useEffect(() => {
    if (logoClicks === 3) {
      router.push('/login');
      setLogoClicks(0);
    }
  }, [logoClicks, router]);

  // Navigation and smooth scrolling
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);

    if (href.includes('#')) {
      const [path, hash] = href.split('#');

      if (router.pathname !== '/' && path === '/') {
        router.push('/').then(() => {
          setTimeout(() => {
            document.getElementById(hash)?.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }, 300);
        });
      } else {
        document.getElementById(hash)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <>
      {/* STACKAURA ANNOUNCEMENT */}
      <div
        ref={creditRef}
        className="fixed top-0 left-0 right-0 z-[60] h-8 bg-[#071426] border-b border-red-500/20 flex items-center justify-center px-2"
      >
        <button
          type="button"
          onClick={() => setCreditOpen((open) => !open)}
          aria-expanded={creditOpen}
          className="flex items-center gap-1.5 text-[10px] sm:text-xs font-medium text-white hover:text-red-400 transition-colors"
        >
          <Code2 className="w-3.5 h-3.5 text-red-500" />
          <span className="text-gray-300">Developed by</span>
          <span className="font-bold text-red-500">StackAura.cc</span>
        </button>

        {/* STACKAURA DROPDOWN */}
        {creditOpen && (
          <div className="absolute top-full mt-2 right-3 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 w-60 bg-[#071426] border border-red-500/30 rounded-xl shadow-2xl p-3 z-[70]">

            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>

              <div>
                <p className="text-white text-sm font-bold">
                  StackAura
                </p>
                <p className="text-red-400 text-[10px]">
                  Digital Solutions
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed mb-3">
              Need a professional website, app, SEO or digital
              solutions for your business?
            </p>

            <div className="space-y-2">
              <a
                href="https://stackaura.cc"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setCreditOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold py-2.5 rounded-lg transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Visit StackAura.cc
              </a>

              <a
                href={emailLink}
                onClick={() => setCreditOpen(false)}
                className="flex items-center justify-center gap-2 w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-semibold py-2.5 rounded-lg transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>

      {/* MAIN NAVBAR */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'top-8 bg-white shadow-lg'
            : 'top-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">

            {/* LOGO */}
            <button
              onClick={() => setLogoClicks((c) => c + 1)}
              aria-label="Kuwait India Driving School logo"
              className="flex items-center space-x-2 focus:outline-none min-w-0"
            >
              <div className="flex items-center space-x-1 flex-shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-600" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-600" />
              </div>

              <span
                className={`font-bold text-xs sm:text-base transition-colors ${
                  isScrolled ? 'text-gray-900' : 'text-white'
                }`}
              >
                Kuwait India Driving School
              </span>
            </button>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden md:flex items-center space-x-1">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 hover:bg-green-600 hover:text-white ${
                    isScrolled ? 'text-gray-700' : 'text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}

              {/* DESKTOP CALL BUTTON */}
              <a
                href="tel:+96555998579"
                className="ml-2 flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>

              {/* DESKTOP WHATSAPP BUTTON */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp us"
                className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#1DA851] text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>

            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className={`md:hidden p-2 rounded-lg flex-shrink-0 ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}
            >
              {menuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>

          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t shadow-lg">
            <div className="px-4 py-3 space-y-1">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block px-3 py-2 rounded-lg text-gray-700 font-medium hover:bg-green-50 hover:text-green-700 transition-colors"
                >
                  {link.name}
                </a>
              ))}

              {/* MOBILE CALL */}
              <a
                href="tel:+96555998579"
                className="relative flex items-center justify-center gap-2 overflow-hidden bg-green-600 hover:bg-green-700 text-white px-3 py-3 rounded-lg font-semibold mt-3"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us - +965 55998579</span>
                <span className="mobile-phone-line" />
              </a>

              {/* MOBILE WHATSAPP */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1DA851] text-white px-3 py-3 rounded-lg font-semibold mt-2 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Us</span>
              </a>

              {/* MOBILE STACKAURA CONTACT */}
              <a
                href={emailLink}
                className="flex items-center justify-center gap-2 px-3 py-3 mt-2 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Mail className="w-4 h-4" />
                Need a Similar Website? Contact Us
              </a>

            </div>
          </div>
        )}
      </nav>

      {/* PHONE ANIMATION */}
      <style jsx global>{`
        .mobile-phone-line {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 2px;
          width: 35%;
          background: #fde047;
          animation: phoneLineMove 2s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes phoneLineMove {
          0% {
            transform: translateX(-100%);
          }

          100% {
            transform: translateX(300%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .mobile-phone-line {
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}
