import { useEffect, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  ShieldCheck,
  Wrench,
  Scale,
  Building2,
  ChevronRight,
  MapPin,
  PhoneCall,
  Briefcase,
  UserCheck,
  Users,
  FileCheck
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const STATS = [
  { value: 30, suffix: '+', label: 'Years of Metrology Excellence' },
  { value: 15, suffix: 'K+', label: 'Verified Commercial Deployments' },
  { value: 600, suffix: '+', label: 'Certified Weighing Variants' },
  { value: 100, suffix: '%', label: 'Legal Metrology Compliance' },
];

const EXPERTISE_AREAS = [
  {
    icon: Scale,
    title: 'Electronic & Table Top Balances',
    description: 'High-sensitivity digital micro-balances and dual-display retail counters built for precise commercial trading and grocery stores.',
  },
  {
    icon: Wrench,
    title: 'Heavy Industrial Platform Scales',
    description: 'Rugged structural steel platforms and heavy load-cell systems engineered for continuous factory-floor manufacturing and warehouse logistics.',
  },
  {
    icon: Building2,
    title: 'Weighbridges & Custom Systems',
    description: 'Heavy-capacity axle load and truck weighing terminals designed for seamless freight yards, agricultural mandis, and industrial complexes.',
  },
];

const MILESTONES = [
  { year: '1995', title: 'Foundational Roots', desc: 'Established in Siddiamber Bazar, Hyderabad, specializing in robust mechanical weighing instruments.' },
  { year: '2008', title: 'Digital Transformation', desc: 'Pioneered micro-controller digital indicators, high-resolution load cells, and electronic laboratory scales.' },
  { year: '2018', title: 'Heavy Industrial Scale-Up', desc: 'Expanded product lines into heavy-duty platform scales, crane scales, and customized automation weighing bays.' },
  { year: 'Present', title: 'Smart Metrology Era', desc: 'Integrating IoT diagnostic capabilities, thermal bill-printing integration, and cloud-synced inventory tracking.' },
];

const WEBSITE_URL = "https://savarkundla-scales.vercel.app";
export default function AboutUs () {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const storyRef = useRef(null);
  const expertiseRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ---------------- HERO ENTRANCE ----------------
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });
      heroTl
        .fromTo('.hero-badge-wrap', { opacity: 0, y: 20 }, { opacity: 1, y: 0, delay: 0.1 })
        .fromTo('.hero-title-anim', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.15 }, '-=0.8')
        .fromTo('.hero-subtitle-anim', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.9 }, '-=0.7')
        .fromTo('.hero-cta-anim', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6');

      // ---------------- STATS COUNTER ----------------
      STATS.forEach((stat, idx) => {
        const obj = { val: 0 };
        const el = document.getElementById(`stat-val-${idx}`);

        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.to(obj, {
              val: stat.value,
              duration: 2.2,
              ease: 'power3.out',
              onUpdate: () => {
                if (el) {
                  el.innerText = Number.isInteger(stat.value)
                    ? Math.floor(obj.val)
                    : obj.val.toFixed(1);
                }
              }
            });
          }
        });
      });

      gsap.fromTo(
        '.about-stat-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
          },
        }
      );

      // ---------------- STORY REVEAL ----------------
      gsap.fromTo(
        '.story-anim-item',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top 75%',
          },
        }
      );

      // ---------------- EXPERTISE CARDS ----------------
      gsap.fromTo(
        '.expertise-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: expertiseRef.current,
            start: 'top 80%',
          },
        }
      );

      // ---------------- TIMELINE CARDS ----------------
      gsap.fromTo(
        '.timeline-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 80%',
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Head>
        <title>
          About Savarkundla Scales | Leading Weighing Scale Dealer in Hyderabad
        </title>

        <meta
          name="description"
          content="Learn about Savarkundla Scales, a trusted weighing scale dealer in Hyderabad with over 30 years of experience. We supply digital weighing scales, industrial platform scales, tabletop scales, bench scales, hanging scales, healthcare weighing machines and Legal Metrology approved weighing solutions."
        />

        <meta
          name="keywords"
          content="
          Savarkundla Scales,
          Savarkundla Scales Hyderabad,
About Savarkundla Scales,
Weighing scale dealer Hyderabad,
Electronic weighing scale supplier,
Industrial weighing scale dealer,
Commercial weighing machine supplier,
Platform scale dealer,
Digital weighing machine shop,
Bench scale supplier,
Table top weighing scale,
Hanging weighing scale,
Heavy duty platform scale,
Health weighing scale,
Electronic weighing machine,
Legal Metrology approved scales,
Phoenix weighing scale dealer,
Sathyam weighing scale dealer,
Jackson weighing scale dealer,
Industrial weighing machine Hyderabad,
Best weighing scale dealer,
Digital weighing scale near me,
Weighing scale shop near me,
Industrial weighing scale near me,
Platform weighing scale near me,
Commercial weighing machine near me,
Weighing machine supplier near me
"
        />

        <meta name="author" content="Savarkundla Scales" />
        <meta name="robots" content="index,follow,max-image-preview:large" />

        <link rel="canonical" href={`${WEBSITE_URL}/about`} />
        <link rel="icon" href="/favicon.ico" sizes="any" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta
          property="og:title"
          content="About Savarkundla Scales | Trusted Weighing Scale Dealer in Hyderabad"
        />
        <meta
          property="og:description"
          content="Over 30 years of excellence in supplying industrial, commercial and retail weighing scales. Trusted dealer of Phoenix, Sathyam and Jackson weighing solutions."
        />
        <meta
          property="og:url"
          content={`${WEBSITE_URL}/about`}
        />
        <meta
          property="og:site_name"
          content="Savarkundla Scales"
        />
        <meta
          property="og:image"
          content={`${WEBSITE_URL}/images/main-logo.png`}
        />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="About Savarkundla Scales"
        />
        <meta
          name="twitter:description"
          content="Leading supplier of industrial and commercial weighing scales in Hyderabad."
        />
        <meta
          name="twitter:image"
          content={`${WEBSITE_URL}/images/main-logo.png`}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "AboutPage",
                "@id": `${WEBSITE_URL}/about`,
                "url": `${WEBSITE_URL}/about`,
                "name": "About Savarkundla Scales",
                "description":
                  "Learn about Savarkundla Scales, Hyderabad's trusted supplier of electronic weighing scales and industrial weighing solutions."
              },
              {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "@id": `${WEBSITE_URL}/#business`,
                "name": "Savarkundla Scales",
                "url": WEBSITE_URL,
                "logo": `${WEBSITE_URL}/images/main-logo.png`,
                "image": `${WEBSITE_URL}/images/store.jpg`,
                "telephone": "+91-9391023647",
                "priceRange": "₹₹",

                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Siddiamber Bazar Main Road",
                  "addressLocality": "Hyderabad",
                  "addressRegion": "Telangana",
                  "postalCode": "500012",
                  "addressCountry": "IN"
                },

                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": "17.3850",
                  "longitude": "78.4867"
                },

                "description":
                  "Savarkundla Scales is a trusted supplier of industrial, commercial and retail weighing scales in Hyderabad offering platform scales, tabletop scales, hanging scales, healthcare scales and Legal Metrology compliant weighing solutions.",

                "sameAs": [
                  "https://www.justdial.com/Hyderabad/Savarkundla-Scales-Siddiamber-Bazar-Main-Road-Siddiamber-Bazar/040PXX40-XX40-091105150231-M9D3_BZDET",
                  "https://www.indiamart.com/savarkundlascale/profile.html"
                ]
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": WEBSITE_URL
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "About Us",
                    "item": `${WEBSITE_URL}/about`
                  }
                ]
              }
            ])
          }}
        />
      </Head>

      <main ref={pageRef} className="modern-about-page">

        {/* =================================================================
           1. HERO SECTION (DARK METROLOGY THEME)
           ================================================================= */}
        <section ref={heroRef} className="about-hero-section">
          <div className="hero-bg-glow" />
          <div className="hero-grid-overlay" />

          <div className="container hero-container">
            <div className="hero-badge-wrap">
              <div className="metrology-badge">
                <ShieldCheck size={16} />
                <span>Government Stamped & Authorized Dealers</span>
              </div>
            </div>

            <h1 className="hero-title-anim">
              Three Decades of Unwavering <br />
              <span className="text-gradient">Precision Measurement.</span>
            </h1>

            <p className="hero-subtitle-anim">
              Headquartered in the commercial heart of Siddiamber Bazar, Hyderabad, <strong>Savarkundla Scales</strong> is a premier name in industrial weighing technology, laboratory micro-balances, and legal metrology certified instruments.
            </p>

            <div className="hero-cta-anim hero-actions">
              <Link href="/contact" className="primary-btn-glow">
                <span>Connect with Our Engineers</span>
                <ChevronRight size={18} />
              </Link>
              <Link href="/products" className="secondary-btn-glass">
                <span>Browse Product Catalog</span>
              </Link>
            </div>
          </div>
        </section>

        {/* =================================================================
           2. METRICS STATS COUNTER BAR
           ================================================================= */}
        <section ref={statsRef} className="stats-bar-section">
          <div className="container">
            <div className="stats-grid">
              {STATS.map((stat, idx) => (
                <div key={idx} className="about-stat-card">
                  <div className="stat-glow" />
                  <div className="stat-number-wrap">
                    <span id={`stat-val-${idx}`} className="stat-val">0</span>
                    <span className="stat-suffix">{stat.suffix}</span>
                  </div>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
           3. HERITAGE & STORY SECTION
           ================================================================= */}
        <section ref={storyRef} className="heritage-section">
          <div className="container heritage-grid">
            <div className="heritage-content story-anim-item">
              <span className="section-eyebrow">ESTABLISHED HERITAGE</span>
              <h2>Rooted in Siddiamber Bazar, Trusted Across India</h2>
              <p>
                Founded with a singular vision to eradicate commercial measurement variance, Savarkundla Scales has grown from a regional trading hub into a trusted institutional supplier for commercial stores, agricultural mandis, and heavy manufacturing plants.
              </p>
              <p>
                Every weighing scale, load cell indicator, and platform system we distribute adheres strictly to the guidelines of the <strong>Legal Metrology Department</strong>, guaranteeing absolute transactional integrity and precision accuracy.
              </p>

              <div className="heritage-meta-box">
                <div className="meta-row">
                  <MapPin size={20} className="meta-icon" />
                  <div>
                    <strong>Primary Hub:</strong>
                    <span>Siddiamber Bazar Main Road, Hyderabad - 500012</span>
                  </div>
                </div>
                <div className="meta-row">
                  <PhoneCall size={20} className="meta-icon" />
                  <div>
                    <strong>Direct Consultation:</strong>
                    <span>Expert On-Site Calibration & Stamping Support Available</span>
                  </div>
                </div>
              </div>
            </div>

            {/* UPDATED MOCKUP CARD WITH BASIC INFORMATION */}
            <div className="heritage-visual story-anim-item">
              <div className="engineering-card-mockup">
                <div className="mockup-header">
                  <div className="dot red" />
                  <div className="dot yellow" />
                  <div className="dot green" />
                  <span className="mockup-title">basic_firm_information.profile</span>
                </div>
                <div className="mockup-body">

                  <div className="info-row">
                    <div className="info-label-group">
                      <Briefcase size={16} />
                      <span>Nature of Business</span>
                    </div>
                    <span className="info-value">Trader - Retailer</span>
                  </div>

                  <div className="info-row">
                    <div className="info-label-group">
                      <Scale size={16} />
                      <span>Additional Business</span>
                    </div>
                    <span className="info-value list-text">Retail & Wholesale Business</span>
                  </div>

                  <div className="info-row">
                    <div className="info-label-group">
                      <UserCheck size={16} />
                      <span>Company CEO</span>
                    </div>
                    <span className="info-value">Sanjay Parmar</span>
                  </div>

                  <div className="info-row">
                    <div className="info-label-group">
                      <Users size={16} />
                      <span>Total Employees</span>
                    </div>
                    <span className="info-value">Upto 10 People</span>
                  </div>

                  <div className="info-row">
                    <div className="info-label-group">
                      <FileCheck size={16} />
                      <span>Legal Status / GST</span>
                    </div>
                    <span className="info-value">Proprietorship (Reg. 2017)</span>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
           4. CORE EXPERTISE SOLUTIONS
           ================================================================= */}
        <section ref={expertiseRef} className="expertise-section">
          <div className="container">
            <div className="section-header-center">
              <span className="section-eyebrow">WHAT WE DELIVER</span>
              <h2>Comprehensive Weighing Ecosystems</h2>
              <p>Engineered for high-volume trade, delicate laboratory analysis, and rugged industrial environments.</p>
            </div>

            <div className="expertise-grid">
              {EXPERTISE_AREAS.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="expertise-card">
                    <div className="card-top-icon">
                      <IconComponent size={24} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="card-bottom-accent" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
           5. TIMELINE SECTION
           ================================================================= */}
        <section ref={timelineRef} className="timeline-section-alt">
          <div className="container">
            <div className="section-header-center">
              <span className="section-eyebrow">GROWTH TRAJECTORY</span>
              <h2>Milestones That Shaped Our Legacy</h2>
            </div>

            <div className="timeline-grid-alt">
              {MILESTONES.map((item, idx) => (
                <div key={idx} className="timeline-card">
                  <div className="year-pill">{item.year}</div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
           6. CALL TO ACTION BANNER
           ================================================================= */}
        <section className="about-cta-section">
          <div className="container">
            <div className="cta-banner-card">
              <div className="banner-glow" />
              <div className="banner-content">
                <h2>Looking for Certified Scales or Custom Calibration?</h2>
                <p>Speak with our senior metrology specialists today for product inquiries, bulk orders, or annual maintenance contracts.</p>
              </div>
              <div className="banner-actions">
                <Link href="/contact" className="primary-btn-glow">
                  <span>Get in Touch</span>
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}