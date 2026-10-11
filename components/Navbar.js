import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Menu, X, Phone } from 'lucide-react';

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

  const router = useRouter();

  // Detect scrolling
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Reset logo clicks after 2 seconds
  useEffect(() => {
    if (logoClicks === 0) return;

    const timer = setTimeout(() => {
      setLogoClicks(0);
    }, 2000);

    return () => clearTimeout(timer);
  }, [logoClicks]);

  // Triple-click logo to open admin login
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

  // Prefilled email inquiry
  const emailLink =
    'mailto:sureshwork1991@gmail.com' +
    '?subject=Website%20Development%20Inquiry' +
    '&body=Hello,%0D%0A%0D%0A' +
    'I am interested in your digital services, including:%0D%0A' +
    '- Website Development%0D%0A' +
    '- App Development%0D%0A' +
    '- SEO Optimization%0D%0A' +
    '- Google Business Profile Setup and Optimization%0D%0A' +
    '- Digital Marketing and More%0D%0A%0D%0A' +
    'Please share more details about pricing and timelines.%0D%0A%0D%0A' +
    'Thank you.';

  return (
    <>
      {/* Top Announcement Bar: Hidden When Scrolling */}
      <div
        aria-hidden={isScrolled}
        className={`fixed top-0 left-0 right-0 z-[60] h-8 bg-gray-950 border-b border-yellow-500/30 flex items-center justify-center px-2 transition-transform duration-300 ${
          isScrolled
            ? '-translate-y-full pointer-events-none'
            : 'translate-y-0'
        }`}
      >
        <a
          href={emailLink}
          tabIndex={isScrolled ? -1 : 0}
          className="text-yellow-400 text-[10px] sm:text-sm font-medium text-center hover:text-yellow-300 transition-colors"
        >
          ✨ Need a similar website? Click here for Website Development,
          App Development, SEO &amp; More!
        </a>
      </div>

      {/* Main Navbar: Always Visible */}
      <nav
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'top-0 bg-white shadow-lg'
            : 'top-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">

            {/* Logo */}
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

            {/* Desktop Navigation */}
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

              {/* Desktop Call Button */}
              <a
                href="tel:+96555998579"
                className="ml-2 flex items-center space-x-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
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

        {/* Mobile Navigation Menu */}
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

              {/* Mobile Call Button */}
              <a
                href="tel:+96555998579"
                className="relative flex items-center space-x-2 overflow-hidden bg-green-600 hover:bg-green-700 text-white px-3 py-3 rounded-lg font-semibold mt-2"
              >
                <Phone className="w-4 h-4" />
                <span>+965 55998579</span>

                {/* Moving Yellow Line */}
                <span className="mobile-phone-line" />
              </a>

              {/* Mobile Email Contact */}
              <a
                href={emailLink}
                className="block px-3 py-3 mt-2 text-sm font-semibold text-yellow-700 hover:bg-yellow-50 rounded-lg transition-colors"
              >
                Need a similar website? Contact us
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Phone Animation */}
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