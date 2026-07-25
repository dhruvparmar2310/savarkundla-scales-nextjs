import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  ArrowUp,
  ShieldCheck,
  Award,
  Clock,
  Sparkles,
} from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
];

const CATEGORIES = [
  { label: 'Commercial Scales', href: '/products#commercial' },
  { label: 'Industrial Weighing', href: '/products#industrial' },
  { label: 'Jewelry & Precision', href: '/products#precision' },
  { label: 'Platform Scales', href: '/products#platform' },
  { label: 'Custom Solutions', href: '/products#custom' },
];

const MAPS_URL =
  'https://maps.google.com/maps?vet=10CAAQoqAOahcKEwjA3uP7o-2VAxUAAAAAHQAAAAAQCQ..i&rlz=1C5XQIR_enIN1198IN1198&pvq=CgwvZy8xcTVibGZjNXoiGAoSc2F2YXJrdW5kbGEgc2NhbGVzEAIYAw&lqi=ChxzYXZhcmt1bmRsYSBzY2FsZXMgaHlkZXJhYmFkSL7ZmqmVloCACFooEAAQARgAGAEYAiIcc2F2YXJrdW5kbGEgc2NhbGVzIGh5ZGVyYWJhZJIBFmVsZWN0cm9uaWNzX3dob2xlc2FsZXI&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3bcb978081555139:0xacb27a3ca2edb625';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="site-footer">
      {/* Background Lighting & Glow Effects */}
      <div className="footer-glow footer-glow-left" />
      <div className="footer-glow footer-glow-right" />
      <div className="footer-grid-overlay" />

      {/* Trust Highlights Section */}
      <div className="footer-highlights">
        <div className="container footer-highlights-grid">
          <div className="highlight-card">
            <div className="highlight-icon">
              <Award size={22} />
            </div>
            <div className="highlight-content">
              <h4>Certified Precision</h4>
              <p>Government stamping & legal metrology compliant</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <ShieldCheck size={22} />
            </div>
            <div className="highlight-content">
              <h4>30+ Years Trust</h4>
              <p>Hyderabad’s trusted weighing equipment partner</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon">
              <Clock size={22} />
            </div>
            <div className="highlight-content">
              <h4>On-Site Service</h4>
              <p>Prompt calibration, repair & maintenance support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="footer-main">
        <div className="container footer-main-grid">
          {/* Brand Identity Column */}
          <div className="footer-col footer-brand-col">
            <Link href="/" className="footer-logo">
              <span className="logo-title">
                Savarkundla <strong>Scales</strong>
              </span>
              <span className="logo-slogan">
                Precision Weighing Solutions
              </span>
            </Link>

            <p className="footer-tagline">
              Delivering industrial-grade accuracy, heavy-duty build quality, and comprehensive weighing solutions tailored for business needs.
            </p>

            <div className="business-hours-badge">
              <span className="hours-dot" />
              <div className="hours-meta">
                <span className="hours-label">Business Hours</span>
                <span className="hours-time">Mon – Sat: 10:00 AM – 8:30 PM</span>
              </div>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="footer-col">
            <h3 className="footer-heading">Navigation</h3>
            <ul className="footer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span>{link.label}</span>
                    <ArrowUpRight size={15} className="link-arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Range Column */}
          <div className="footer-col">
            <h3 className="footer-heading">Product Range</h3>
            <ul className="footer-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <Link href={cat.href}>
                    <span>{cat.label}</span>
                    <ArrowUpRight size={15} className="link-arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Cards Column */}
          <div className="footer-col footer-contact-col">
            <h3 className="footer-heading">Get in Touch</h3>
            <div className="contact-list">
              <a href="tel:+919876543210" className="contact-card">
                <div className="icon-wrapper">
                  <Phone size={17} />
                </div>
                <div className="contact-info">
                  <small>Call Direct</small>
                  <strong>+91 98765 43210</strong>
                </div>
              </a>

              <a href="mailto:info@savarkundlascales.com" className="contact-card">
                <div className="icon-wrapper">
                  <Mail size={17} />
                </div>
                <div className="contact-info">
                  <small>Email Inquiries</small>
                  <strong>info@savarkundlascales.com</strong>
                </div>
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <div className="icon-wrapper">
                  <MapPin size={17} />
                </div>
                <div className="contact-info">
                  <small>Visit Store</small>
                  <strong>Siddiamber Bazar, Hyderabad</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="copyright-text">
            © {new Date().getFullYear()} Savarkundla Scales. All rights reserved.
          </p>

          <div className="footer-bottom-actions">
            <div className="legal-links">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span className="dot">•</span>
              <Link href="/terms">Terms of Service</Link>
            </div>

            <button
              type="button"
              className="scroll-top-btn"
              onClick={scrollToTop}
              aria-label="Scroll to top"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}