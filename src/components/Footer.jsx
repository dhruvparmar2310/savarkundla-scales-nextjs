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
  ExternalLink,
} from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Visual Gallery', href: '/gallery' },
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

export default function Footer () {
  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="site-footer-elite">
      {/* Dynamic Ambient Background Elements */}
      <div className="elite-glow elite-glow-top" />
      <div className="elite-glow elite-glow-bottom" />
      <div className="elite-grid-pattern" />

      {/* Trust & Accreditations Marquee Bar */}
      {/* <div className="elite-trust-bar">
        <div className="container elite-trust-grid">
          <div className="trust-badge-item">
            <div className="trust-icon-box">
              <Award size={20} />
            </div>
            <div className="trust-text">
              <h4>Legal Metrology Certified</h4>
              <p>Government approved stamping & verification</p>
            </div>
          </div>

          <div className="trust-badge-item">
            <div className="trust-icon-box">
              <ShieldCheck size={20} />
            </div>
            <div className="trust-text">
              <h4>3+ Decades Legacy</h4>
              <p>Hyderabad’s benchmark for weighing accuracy</p>
            </div>
          </div>

          <div className="trust-badge-item">
            <div className="trust-icon-box">
              <Clock size={20} />
            </div>
            <div className="trust-text">
              <h4>Expert On-Site Care</h4>
              <p>Rapid calibration & technical troubleshooting</p>
            </div>
          </div>
        </div>
      </div> */}

      {/* Core Footer Body */}
      <div className="elite-footer-body">
        <div className="container elite-body-grid">

          {/* Col 1: Brand Matrix */}
          <div className="elite-col brand-matrix">
            <Link href="/" className="elite-logo-lockup">
              <span className="logo-main-text">
                Savarkundla <strong>Scales</strong>
              </span>
              <span className="logo-sub-text">Industrial Metrology Hub</span>
            </Link>

            <p className="brand-mission-statement">
              Engineered for absolute accuracy. Delivering heavy-duty industrial weighing instruments, high-precision retail balances, and customized digital solutions.
            </p>

            <div className="operational-status-box">
              <span className="status-live-pulse" />
              <div className="status-details">
                <span className="status-title">Showroom Hours</span>
                <span className="status-timing">Monday – Saturday: 10:00 AM – 8:30 PM</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="elite-col">
            <h3 className="column-heading">Navigation</h3>
            <ul className="elite-nav-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="elite-link-item">
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} className="hover-icon" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Product Portfolio */}
          <div className="elite-col">
            <h3 className="column-heading">Product Lines</h3>
            <ul className="elite-nav-links">
              {CATEGORIES.map((cat) => (
                <li key={cat.label}>
                  <Link href={cat.href} className="elite-link-item">
                    <span>{cat.label}</span>
                    <ArrowUpRight size={14} className="hover-icon" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Direct Access / Connections */}
          <div className="elite-col contact-matrix">
            <h3 className="column-heading">Direct Connect</h3>
            <div className="elite-contact-stack">
              <a href="tel:+919876543210" className="contact-action-card">
                <div className="card-icon-frame">
                  <Phone size={16} />
                </div>
                <div className="card-text-block">
                  <span className="label-sub">Direct Line</span>
                  <span className="label-main">+91 98765 43210</span>
                </div>
              </a>

              <a href="mailto:info@savarkundlascales.com" className="contact-action-card">
                <div className="card-icon-frame">
                  <Mail size={16} />
                </div>
                <div className="card-text-block">
                  <span className="label-sub">Email Support</span>
                  <span className="label-main">info@savarkundlascales.com</span>
                </div>
              </a>

              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-action-card map-descriptor"
              >
                <div className="card-icon-frame">
                  <MapPin size={16} />
                </div>
                <div className="card-text-block">
                  <span className="label-sub">Showroom Location</span>
                  <span className="label-main">Siddiamber Bazar, Hyderabad</span>
                </div>
                <ExternalLink size={13} className="external-map-icon" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright & Secondary Action Bar */}
      <div className="elite-footer-bottom">
        <div className="container bottom-inner-wrapper">
          <p className="copyright-notice">
            © {new Date().getFullYear()} Savarkundla Scales. All rights reserved.
          </p>

          <div className="bottom-meta-actions">
            <div className="compliance-links">
              <Link href="https://www.justdial.com/Hyderabad/Savarkundla-Scales-Siddiamber-Bazar-Main-Road-Siddiamber-Bazar/040PXX40-XX40-091105150231-M9D3_BZDET">Just Dail</Link>
              <span className="separator">•</span>
              <Link href="https://www.indiamart.com/savarkundlascale/">India Mart</Link>
            </div>

            <button
              type="button"
              className="scroll-to-top-pill"
              onClick={scrollToTop}
              aria-label="Return to top of page"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}