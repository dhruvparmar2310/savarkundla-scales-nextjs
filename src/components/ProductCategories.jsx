import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PRODUCT_CATEGORIES = [
  {
    id: 'platform-scales',
    number: '01',
    title: 'Platform Scales',
    tagline: 'Heavy Industrial',
    description:
      'Heavy-duty weighing solutions built for warehouses, manufacturing, and demanding commercial environments.',
    image: '/images/plathform-scale.png',
    href: '/products/platform-scales',
  },
  {
    id: 'table-top-scales',
    number: '02',
    title: 'Table Top Scales',
    tagline: 'Retail & Counter',
    description:
      'Compact, ultra-accurate scales for retail counters, laboratories, and everyday commercial operations.',
    image: '/images/table-top-retail-scale.webp',
    href: '/products/table-top-scales',
  },
  {
    id: 'industrial-scales',
    number: '03',
    title: 'Industrial Scales',
    tagline: 'High Capacity',
    description:
      'Engineered weighing systems for heavy enterprise material handling and continuous high-load operations.',
    image: '/images/categories/industrial-scale.jpg',
    href: '/products/industrial-scales',
  },
  {
    id: 'crane-scales',
    number: '04',
    title: 'Crane Scales',
    tagline: 'Overhead Lifting',
    description:
      'Precision suspended overhead weighing equipment for foundry, shipping, and heavy logistics.',
    image: '/images/categories/crane-scale.jpg',
    href: '/products/crane-scales',
  },
  {
    id: 'retail-scales',
    number: '05',
    title: 'Retail Scales',
    tagline: 'Smart Point of Sale',
    description:
      'Intelligent price-computing scales designed for modern supermarkets, markets, and retail shops.',
    image: '/images/categories/retail-scale.jpg',
    href: '/products/retail-scales',
  },
];

export default function ProductCategories() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const introRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headingRef.current, introRef.current],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="premium-categories-light">
      {/* Target Corner Gradient Lights */}
      <div className="corner-gradient gradient-top-right" />
      <div className="corner-gradient gradient-bottom-left" />

      <div className="container">
        {/* ---------- HEADER ---------- */}
        <div className="category-header">
          <div ref={headingRef} className="header-left">
            <div className="category-badge">
              <span className="badge-dot" />
              <span>Core Catalogue</span>
            </div>
            <h2 className="main-title">
              Engineered for precision. <br />
              <span>Built for any load.</span>
            </h2>
          </div>

          <div ref={introRef} className="header-right">
            <p className="description">
              From high-precision laboratory scale counter-tops to high-capacity overhead crane scales, explore our engineered weighing solutions.
            </p>
            <Link href="/products" className="view-all-button">
              <span>Explore All Products</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* ---------- INTERACTIVE ACCORDION GRID ---------- */}
        <div className="category-cards-accordion">
          {PRODUCT_CATEGORIES.map((category, index) => {
            const isActive = activeCard === index;
            return (
              <Link
                key={category.id}
                href={category.href}
                ref={(el) => (cardsRef.current[index] = el)}
                className={`accordion-card ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveCard(index)}
              >
                <div className="card-bg-wrap">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="card-bg-image"
                  />
                  <div className="card-gradient-overlay" />
                </div>

                <div className="card-header-bar">
                  <span className="card-number">{category.number}</span>
                  <span className="card-tagline">{category.tagline}</span>
                </div>

                <div className="card-body">
                  <h3 className="card-title">{category.title}</h3>
                  <p className="card-desc">{category.description}</p>
                </div>

                <div className="card-footer">
                  <span className="action-text">Explore Category</span>
                  <span className="action-circle">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}