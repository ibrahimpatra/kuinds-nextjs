
import {
  Facebook,
  Instagram,
  Twitter,
  Phone,
  MapPin,
  Mail,
  MessageCircle,
  Globe,
  ArrowUpRight,
  Code2,
  ExternalLink,
} from 'lucide-react';

export default function Footer() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const stackAuraEmail =
    'mailto:sureshwork1991@gmail.com' +
    '?subject=Website%20Development%20Inquiry' +
    '&body=Hello%20StackAura,%0D%0A%0D%0A' +
    'I%20am%20interested%20in%20your%20digital%20services.%0D%0A%0D%0A' +
    'Please%20share%20your%20services,%20pricing,%20and%20timelines.%0D%0A%0D%0A' +
    'Thank%20you.';

  const whatsappLink = 'https://wa.me/96566523937';

  return (
    <footer className="bg-[#071426] text-gray-300">



      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-9">

          {/* Brand */}
          <div className="space-y-4">

            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 rounded-full bg-red-600" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-600" />
              </div>

              <h3 className="text-white font-bold text-lg">
                Kuwait India Driving School
              </h3>
            </div>

            <p className="text-sm leading-relaxed text-gray-400">
              Kuwait's premier Indian driving school offering professional
              driving lessons in multiple languages. Get your license
              with confidence!
            </p>

            <div className="flex space-x-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-400 hover:text-red-400 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 hover:text-red-400 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="text-gray-400 hover:text-red-400 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2 text-sm">
              {[
                'about',
                'services',
                'testimonials',
                'contact',
              ].map((id) => (
                <li key={id}>
                  <a
                    href={`/#${id}`}
                    onClick={(e) => scrollTo(e, id)}
                    className="hover:text-red-400 transition-colors capitalize"
                  >
                    {id === 'about'
                      ? 'About Us'
                      : id.charAt(0).toUpperCase() + id.slice(1)}
                  </a>
                </li>
              ))}

              <li>
                <a
                  href="/blog"
                  className="hover:text-red-400 transition-colors"
                >
                  Blog
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Services
            </h4>

            <ul className="space-y-2 text-sm">
              {[
                'Beginner Lessons',
                'Test Preparation',
                'Manual Training',
                'Automatic Training',
                'Pickup & Drop',
                'Private Classes',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="/#services"
                    onClick={(e) => scrollTo(e, 'services')}
                    className="hover:text-red-400 transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">
              Contact Us
            </h4>

            <ul className="space-y-4 text-sm">

              <li>
                <a
                  href="tel:+96555998579"
                  className="flex items-center gap-3 hover:text-red-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>+965 55998579</span>
                </a>
              </li>

              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 hover:text-red-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>WhatsApp: +965 66523937</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@kuwaitindiadriving.com"
                  className="flex items-center gap-3 hover:text-red-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>info@kuwaitindiadriving.com</span>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span>Salmiya & Farwaniya, Kuwait</span>
              </li>

            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-gray-500">

          <p>
            © {new Date().getFullYear()} Kuwait India Driving School.
            All rights reserved.
          </p>

          <a
            href="https://stackaura.cc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-gray-400 hover:text-red-400 transition-colors"
          >
            Designed & Developed by
            <span className="font-bold text-red-500">
              StackAura
            </span>
            <ArrowUpRight className="w-3 h-3" />
          </a>

        </div>

      </div>
      {/* STACKAURA BRANDING */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

        <div className="relative overflow-hidden rounded-xl border border-red-500/20 bg-gradient-to-br from-[#0c1c32] via-[#101d32] to-[#172338] p-5 sm:p-7">

          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">

            {/* Brand Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">

              <div>
                <p className="text-red-400 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase mb-2">
                  Website Design & Development Partner
                </p>

                <a
                  href="https://stackaura.cc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-red-600 flex items-center justify-center">
                    <Code2 className="w-5 h-5 text-white" />
                  </div>

                  <span className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    Stack<span className="text-red-500">Aura</span>
                    <span className="text-red-500">.</span>
                  </span>
                </a>
              </div>

              <div className="sm:text-right">
                <p className="text-gray-400 text-xs mb-1">
                  Proudly developed by
                </p>

                <a
                  href="https://stackaura.cc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white font-semibold text-sm hover:text-red-400 transition-colors"
                >
                  StackAura.cc
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>

            {/* Description */}
            <div className="max-w-2xl mb-5">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Build Your Business Online.
                <span className="text-red-500"> Grow Without Limits.</span>
              </h3>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                We build modern digital experiences that help businesses
                grow, attract customers, and stand out online.
              </p>
            </div>

            {/* Services */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                'Website Development',
                'App Development',
                'SEO Optimization',
                'SaaS Development',
                'Funnels & Automation',
                'Digital Marketing',
              ].map((service) => (
                <span
                  key={service}
                  className="px-2.5 py-1.5 rounded-md bg-white/5 border border-white/10 text-gray-300 text-[11px] sm:text-xs"
                >
                  {service}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5">

              <a
                href="https://stackaura.cc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-all"
              >
                <Globe className="w-4 h-4" />
                Visit StackAura
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={stackAuraEmail}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gray-600 hover:border-red-500 hover:bg-red-500/10 text-white text-sm font-semibold transition-all"
              >
                <Mail className="w-4 h-4" />
                Contact Us
              </a>

            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}
