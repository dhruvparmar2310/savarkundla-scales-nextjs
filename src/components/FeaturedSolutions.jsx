import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Wheat, Store, Warehouse, Factory, ArrowRight } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const INDUSTRIES = [
  {
    icon: Wheat,
    title: 'Agriculture & Poultry',
    subtitle: 'Farm & Feed Lot Solutions',
    description: 'Rugged poultry scales and animal weighing platforms built to withstand farm environments while delivering exact mass measurement.',
    link: '/products/poultry-scales',
    image: '/images/brands/satiyam/SATHYAM-Economy-Poultry-Weighing-Scale.jpeg',
  },
  {
    icon: Store,
    title: 'Retail & Supermarkets',
    subtitle: 'Counter & Checkout Balances',
    description: 'Fast-stabilizing table top and bench scales designed for grocery stores, sweet shops, and commercial trading counters.',
    link: '/products/table-top-scales',
    image: '/images/brands/jackson/Table_Top_Pole_Scales-white.png',
  },
  {
    icon: Warehouse,
    title: 'Warehousing & Logistics',
    subtitle: 'Shipping & Freight Weighing',
    description: 'Heavy-duty platform scales and mini balances optimized for accurate inbound/outbound inventory tracking and cargo handling.',
    link: '/products/platform-scales',
    image: '/images/plathform-scale.png',
  },
  {
    icon: Factory,
    title: 'Industrial Manufacturing',
    subtitle: 'Heavy Load Cell Systems',
    description: 'High-capacity industrial floor scales engineered for continuous factory floor shifts and strict legal metrology compliance.',
    link: '/products/bench-scales',
    image: '/images/brands/satiyam/Premium Bench Scale with Grill.jpeg',
  },
];

export default function IndustryApplications() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );

      // Cards Stagger Animation
      gsap.fromTo(
        cardRefs.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="industries-app-section">
      <div className="corner-glow glow-top-left" />
      <div className="corner-glow glow-bottom-right" />
      <div className="light-grid-overlay" />

      <div className="container">
        {/* ================= HEADER ================= */}
        <div ref={headerRef} className="category-header">
          <div className="header-left">
            <div className="category-badge">
              <span className="badge-dot" />
              <span>Sector Expertise</span>
            </div>
            <h2 className="main-title">
              Engineered for every field <br />
              <span>where accuracy counts.</span>
            </h2>
          </div>

          <div className="header-right">
            <p className="description">
              Different sectors demand distinct tolerances and builds. Discover how our certified scales perform across diverse industrial environments.
            </p>
            <Link href="/products" className="view-all-button">
              <span>View All Solutions</span>
              <div className="btn-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* ================= 4-COLUMN SECTOR GRID ================= */}
        <div className="industries-grid">
          {INDUSTRIES.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                ref={(el) => (cardRefs.current[index] = el)}
                // href={item.link}
                className="industry-card"
              >
                <div className="industry-image-bg">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div className="image-overlay" />
                </div>

                <div className="industry-top-row">
                  <div className="industry-icon-box">
                    <Icon size={22} strokeWidth={1.75} />
                  </div>
                  <span className="industry-sub">{item.subtitle}</span>
                </div>

                <div className="industry-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                {/* <div className="industry-footer">
                  <span>Explore Application</span>
                  <ArrowRight size={16} />
                </div> */}

                <div className="card-border-glow" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}