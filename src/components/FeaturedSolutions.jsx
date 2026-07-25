import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  ArrowUpRight,
  Scale,
  ShoppingBasket,
  Factory,
  Banknote,
  Sparkles,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PRODUCTS = [
  {
    id: 'platform-scales',
    number: '01',
    title: 'Platform Scales',
    subtitle: 'Industrial Precision',
    description:
      'Engineered for maximum endurance. Heavy-duty load cell weighing designed for rugged industrial, warehouse, and logistics operations.',
    category: 'Industrial & Commercial',
    icon: Scale,
    image: '/images/plathform-scale.png',
    badge: 'Featured',
  },
  {
    id: 'table-top-scales',
    number: '02',
    title: 'Table Top Scales',
    subtitle: 'Compact & Ultra-Accurate',
    description:
      'High-precision counter weighing solutions designed for rapid commercial and retail environments.',
    category: 'Retail & Commercial',
    icon: ShoppingBasket,
    image: '/images/products/table-top-scale.jpg',
  },
  {
    id: 'industrial-scales',
    number: '03',
    title: 'Industrial Systems',
    subtitle: 'Heavy-Duty Capacity',
    description:
      'Robust weighing platforms engineered to perform in demanding industrial conditions.',
    category: 'Industrial',
    icon: Factory,
    image: '/images/products/industrial-scale.jpg',
  },
  {
    id: 'currency-counting-machines',
    number: '04',
    title: 'Cash Intelligence',
    subtitle: 'Verification & Speed',
    description:
      'High-speed currency counting equipped with advanced multi-layer counterfeit detection.',
    category: 'Business Equipment',
    icon: Banknote,
    image: '/images/products/currency-counter.jpg',
  },
];

export default function FeaturedSolutions() {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const featuredRef = useRef(null);
  const productRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      timeline
        .fromTo(
          eyebrowRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 }
        )
        .fromTo(
          headingRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          descriptionRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.5'
        )
        .fromTo(
          featuredRef.current,
          { y: 50, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.9, ease: 'power4.out' },
          '-=0.3'
        )
        .fromTo(
          productRefs.current,
          { x: 35, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' },
          '-=0.5'
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const FeaturedIcon = PRODUCTS[0].icon;

  return (
    <section ref={sectionRef} className="solutions-light-section">
      <div className="container">
        {/* Header */}
        <div className="solutions-header">
          <div className="header-left">
            <div ref={eyebrowRef} className="solutions-eyebrow">
              <span className="dot" />
              <span>Engineered Precision</span>
            </div>

            <h2 ref={headingRef} className="solutions-heading">
              Built for the way <span>you weigh.</span>
            </h2>
          </div>

          <p ref={descriptionRef} className="solutions-description">
            From everyday retail counters to heavy-duty industrial platforms, explore equipment built for dependable accuracy across every operational demand.
          </p>
        </div>

        {/* Showcase Grid */}
        <div className="solutions-showcase">
          {/* Main Featured Hero Card */}
          <Link
            ref={featuredRef}
            href={`/products/${PRODUCTS[0].id}`}
            className="featured-card"
          >
            <div className="card-image-wrap">
              <img src={PRODUCTS[0].image} alt={PRODUCTS[0].title} />
              <div className="card-overlay" />
            </div>

            <div className="card-body">
              <div className="card-top">
                <span className="product-num">{PRODUCTS[0].number}</span>
                <div className="badge-wrap">
                  <span className="featured-pill">
                    <Sparkles size={13} /> {PRODUCTS[0].badge}
                  </span>
                  <span className="category-pill">{PRODUCTS[0].category}</span>
                </div>
              </div>

              <div className="card-bottom">
                <div className="title-group">
                  <span className="subtitle">{PRODUCTS[0].subtitle}</span>
                  <h3>{PRODUCTS[0].title}</h3>
                  <p>{PRODUCTS[0].description}</p>
                </div>

                <div className="action-btn">
                  <span>Explore Series</span>
                  <div className="btn-icon">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-tech-icon">
              <FeaturedIcon size={26} strokeWidth={1.5} />
            </div>
          </Link>

          {/* Secondary Products Column */}
          <div className="solutions-list">
            {PRODUCTS.slice(1).map((product, index) => {
              const Icon = product.icon;

              return (
                <Link
                  key={product.id}
                  ref={(el) => (productRefs.current[index] = el)}
                  href={`/products/${product.id}`}
                  className="list-item"
                >
                  <div className="item-icon-box">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>

                  <div className="item-content">
                    <div className="item-meta">
                      <span className="item-num">{product.number}</span>
                      <span className="item-cat">{product.category}</span>
                    </div>
                    <h3>{product.title}</h3>
                    <p>{product.description}</p>
                  </div>

                  <div className="item-arrow">
                    <ArrowUpRight size={20} />
                  </div>
                </Link>
              );
            })}

            {/* Catalog Explore Banner */}
            <Link href="/products" className="view-all-card">
              <div className="view-all-text">
                <strong>Need custom weighing specs?</strong>
                <span>Explore all products in catalog</span>
              </div>
              <div className="view-all-icon">
                <ArrowUpRight size={20} />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}