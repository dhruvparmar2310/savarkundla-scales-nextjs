import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const OFFER_CARDS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
    title: 'Precision You Can Trust',
    description: 'Accurate weighing solutions engineered to deliver dependable results across everyday commercial and intense industrial setups.',
    highlight: '01',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Solutions for Every Scale',
    description: 'From compact retail micro-scales to robust heavy-duty bridge systems, we match the ideal equipment to your exact workflow.',
    highlight: '02',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'End-to-End Product Support',
    description: 'Our commitment extends far past purchase. We guide installation, calibration, and long-term preventive equipment maintenance.',
    highlight: '03',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(
        headerRef.current.children,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );

      // Cards Grid Entrance
      gsap.fromTo(
        cardsRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 65%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="why-us-offer-section">
      <div className="section-ambient-glow glow-top-left" />
      <div className="section-ambient-glow glow-bottom-right" />
      <div className="section-grid-pattern" />

      <div className="container">
        {/* Section Header */}
        <div ref={headerRef} className="offer-header">
          <div className="offer-badge">
            <span className="badge-dot" />
            <span>Why Savarkundla Scales</span>
          </div>
          <h2 className="offer-title">
            What We <span>Offer</span>
          </h2>
          <p className="offer-subtitle">
            Industry-leading engineering, unyielding measurement accuracy, and robust end-to-end support tailored for your enterprise growth.
          </p>
        </div>

        {/* 3-Column Feature Cards Grid (Maakrupa Style Architecture) */}
        <div className="offer-cards-grid">
          {OFFER_CARDS.map((card, idx) => (
            <div
              key={card.highlight}
              ref={(el) => (cardsRef.current[idx] = el)}
              className="offer-card"
            >
              <div className="card-top-bar">
                <div className="card-icon-box">{card.icon}</div>
                <span className="card-number">{card.highlight}</span>
              </div>
              <div className="card-body">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
              <div className="card-bottom-action">
                <Link href="/about" className="card-inline-link">
                  <span>Learn More</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
              <div className="card-glow-effect" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}