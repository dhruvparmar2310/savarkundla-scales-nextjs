import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import weighingMachine from '../../public/images/plathform-scale.png';

const HEADING_LINE_1 = ['Precision', 'Weighing'];
const HEADING_LINE_2 = ['Scales,', 'Built', 'to', 'Last'];

const STATS = [
  { value: 25, suffix: '+', label: 'Years of Trust' },
  { value: 500, suffix: '+', label: 'Scale Models' },
  { value: 100, suffix: '%', label: 'Legal Accuracy' },
];

export default function Hero () {
  const heroRef = useRef(null);
  const eyebrowRef = useRef(null);
  const wordRefs = useRef([]);
  const subtextRef = useRef(null);
  const actionsRef = useRef(null);
  const statRefs = useRef([]);
  const statNumberRefs = useRef([]);
  const visualStageRef = useRef(null);
  const imageRef = useRef(null);
  const cardTopRef = useRef(null);
  const cardBottomRef = useRef(null);
  const glowTopRef = useRef(null);
  const glowBottomRef = useRef(null);

  /* ---------- GSAP Entrance Animation Timeline ---------- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        eyebrowRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
        .fromTo(
          wordRefs.current,
          { yPercent: 120, rotateX: -45 },
          { yPercent: 0, rotateX: 0, duration: 1, stagger: 0.05, ease: 'power4.out' },
          '-=0.3'
        )
        .fromTo(
          subtextRef.current,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.6'
        )
        .fromTo(
          actionsRef.current.children,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.12 },
          '-=0.4'
        )
        .fromTo(
          statRefs.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.3'
        )
        .fromTo(
          visualStageRef.current,
          { opacity: 0, scale: 0.9, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power4.out' },
          '-=1.1'
        )
        .fromTo(
          imageRef.current,
          { y: 40, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out' },
          '-=0.7'
        )
        .fromTo(
          [cardTopRef.current, cardBottomRef.current],
          { opacity: 0, y: 20, scale: 0.9 },
          { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: 'back.out(1.5)' },
          '-=0.5'
        );

      // Stat Counter Animation
      STATS.forEach((stat, i) => {
        const counter = { value: 0 };
        tl.to(
          counter,
          {
            value: stat.value,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => {
              if (statNumberRefs.current[i]) {
                statNumberRefs.current[i].textContent = Math.round(counter.value);
              }
            },
          },
          '-=1.2'
        );
      });

      // Continuous Floating Badges
      gsap.to(cardTopRef.current, {
        y: '-=12',
        duration: 3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to(cardBottomRef.current, {
        y: '+=10',
        duration: 3.4,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 0.5,
      });

      // Ambient Background Drift
      gsap.to(glowTopRef.current, {
        x: 30,
        y: -20,
        duration: 8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
      gsap.to(glowBottomRef.current, {
        x: -25,
        y: 20,
        duration: 9,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  /* ---------- Subtle Mouse Parallax Effect ---------- */
  useEffect(() => {
    const section = heroRef.current;
    if (!section) return;

    const handleMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;

      gsap.to(imageRef.current, {
        x: x * 15,
        y: y * 15,
        rotateY: x * 6,
        rotateX: -y * 6,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to(cardTopRef.current, {
        x: x * 22,
        y: y * 22,
        duration: 0.9,
        ease: 'power2.out',
      });

      gsap.to(cardBottomRef.current, {
        x: -x * 18,
        y: -y * 18,
        duration: 0.9,
        ease: 'power2.out',
      });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  let wordIndex = 0;

  return (
    <section ref={heroRef} className="hero-premium">
      {/* Background Ambient Lights */}
      <div ref={glowTopRef} className="hero-glow glow-top-right" />
      <div ref={glowBottomRef} className="hero-glow glow-bottom-left" />
      <div className="hero-grid-pattern" />

      <div className="container hero-inner">
        {/* Left Column: Hero Content */}
        <div className="hero-content">
          <div ref={eyebrowRef} className="hero-badge">
            <span className="badge-dot" />
            <span>Trusted Since 1998 &bull; Savarkundla Scales</span>
          </div>

          <h1 className="hero-title">
            <span className="title-row">
              {HEADING_LINE_1.map((word) => {
                const currentIndex = wordIndex++;
                return (
                  <span key={word} className="word-mask">
                    <span
                      ref={(el) => (wordRefs.current[currentIndex] = el)}
                      className="word"
                    >
                      {word}
                    </span>
                  </span>
                );
              })}
            </span>
            <span className="title-row">
              {HEADING_LINE_2.map((word) => {
                const currentIndex = wordIndex++;
                const isAccent = word === 'Scales,' || word === 'Built';
                return (
                  <span key={word} className="word-mask">
                    <span
                      ref={(el) => (wordRefs.current[currentIndex] = el)}
                      className={`word ${isAccent ? 'word-accent' : ''}`}
                    >
                      {word}
                    </span>
                  </span>
                );
              })}
            </span>
          </h1>

          <p ref={subtextRef} className="hero-description">
            Savarkundla Scales designs, manufactures, and services enterprise-grade precision weighing equipment engineered for accurate performance in tough industrial environments.
          </p>

          <div ref={actionsRef} className="hero-actions">
            <Link href="/contact" className="btn-primary">
              <span>Get a Quote</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link href="/products" className="btn-secondary">
              <span>Explore Catalogue</span>
            </Link>
          </div>

          <div className="hero-stats">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="stat-item"
                ref={(el) => (statRefs.current[i] = el)}
              >
                <div className="stat-number">
                  <span ref={(el) => (statNumberRefs.current[i] = el)}>0</span>
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hero Visual Stage */}
        <div className="hero-visual-container">
          <div ref={visualStageRef} className="visual-stage">
            <div className="stage-halo" />
            <div className="stage-ring ring-outer" />
            <div className="stage-ring ring-inner" />

            <div className="image-wrapper">
              <img
                ref={imageRef}
                src={weighingMachine.src}
                alt="Precision Weighing Machine"
                className="main-product-image"
              />
            </div>

            {/* Glassmorphic Floating Badges */}
            <div ref={cardTopRef} className="floating-badge badge-top">
              <div className="badge-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="badge-text">
                <strong>ISO Certified</strong>
                <span>Legal-for-trade accuracy</span>
              </div>
            </div>

            <div ref={cardBottomRef} className="floating-badge badge-bottom">
              <div className="badge-icon-box accent">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="badge-text">
                <strong>500+ Models</strong>
                <span>Industrial & Retail ranges</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}