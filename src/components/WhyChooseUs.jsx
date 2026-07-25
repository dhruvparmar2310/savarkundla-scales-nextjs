import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const FEATURES = [
  {
    number: '01',
    title: 'Precision You Can Trust',
    description:
      'Accurate weighing solutions designed to deliver dependable results across everyday commercial and industrial applications.',
  },
  {
    number: '02',
    title: 'Solutions for Every Scale',
    description:
      'From compact retail scales to heavy-duty industrial systems, we help you find the right equipment for your specific needs.',
  },
  {
    number: '03',
    title: 'Reliable Product Support',
    description:
      'Our relationship does not end after the sale. We help businesses choose, understand and maintain their weighing equipment.',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const visualRef = useRef(null);
  const featureRefs = useRef([]);
  const counterRef = useRef(null);
  const ringRef = useRef(null);
  const cardFloatingRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Main Entrance Timeline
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
          { y: 20, opacity: 0 },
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
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.5'
        )
        .fromTo(
          featureRefs.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power4.out' },
          '-=0.3'
        )
        .fromTo(
          visualRef.current,
          { scale: 0.85, opacity: 0, rotateX: -15 },
          { scale: 1, opacity: 1, rotateX: 0, duration: 1.1, ease: 'power4.out' },
          '-=0.8'
        )
        .fromTo(
          cardFloatingRef.current,
          { y: 30, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.5)' },
          '-=0.4'
        );

      // Stat Roll-Up
      const counter = { value: 0 };
      gsap.to(counter, {
        value: 25,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = Math.round(counter.value);
          }
        },
      });

      // Continuous Slow Rotation for Radar Ring
      gsap.to(ringRef.current, {
        rotate: 360,
        duration: 25,
        repeat: -1,
        ease: 'none',
      });

      // Ambient Glow Pulse
      gsap.to(glowRef.current, {
        scale: 1.2,
        opacity: 0.8,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, section);

    return () => ctx.revert();
  }, []);

  /* Parallax 3D Tilt on Mouse Move */
  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    if (!section || !visual) return;

    const handleMove = (e) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(visual, {
        rotateY: x * 12,
        rotateX: -y * 12,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to(cardFloatingRef.current, {
        x: x * 20,
        y: y * 20,
        duration: 0.9,
        ease: 'power2.out',
      });
    };

    const handleLeave = () => {
      gsap.to([visual, cardFloatingRef.current], {
        rotateY: 0,
        rotateX: 0,
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    };

    section.addEventListener('mousemove', handleMove);
    section.addEventListener('mouseleave', handleLeave);

    return () => {
      section.removeEventListener('mousemove', handleMove);
      section.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <section ref={sectionRef} className="why-us-premium">
      <div className="why-glow glow-top" />
      <div className="why-glow glow-bottom" />
      <div className="why-grid-overlay" />

      <div className="container">
        <div className="why-layout">
          {/* Left Side Content */}
          <div className="why-content">
            <div ref={eyebrowRef} className="why-badge">
              <span className="badge-dot" />
              <span>Why Savarkundla Scales</span>
            </div>

            <h2 ref={headingRef} className="why-heading">
              We don&apos;t just sell <span>weighing scales.</span> <br />
              We help businesses <span>weigh better.</span>
            </h2>

            <p ref={descriptionRef} className="why-description">
              Choosing the right weighing equipment can make a real difference to your daily operations. We bring together trusted products, practical expertise and dependable support to help you make the right decision.
            </p>

            {/* Feature Cards List */}
            <div className="why-features-list">
              {FEATURES.map((feature, index) => (
                <div
                  key={feature.number}
                  ref={(el) => (featureRefs.current[index] = el)}
                  className="feature-card"
                >
                  <span className="feature-num">{feature.number}</span>
                  <div className="feature-info">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about" className="why-cta-btn">
              <span>Discover our story</span>
              <span className="btn-arrow">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </div>

          {/* Right Side 3D Visual Stage */}
          <div className="why-visual-stage">
            <div ref={visualRef} className="visual-disk">
              <div ref={glowRef} className="disk-ambient-glow" />
              <div ref={ringRef} className="radar-ring" />
              <div className="radar-ring-inner" />

              <div className="counter-box">
                <div className="counter-num-wrap">
                  <span ref={counterRef}>0</span>
                  <span className="plus-sign">+</span>
                </div>
                <span className="counter-label">Years of Industry Leadership</span>
              </div>

              <div className="precision-pill">
                <span className="pill-dot" />
                <span>Precision in Every Measurement</span>
              </div>

              <div className="crosshair-h" />
              <div className="crosshair-v" />
            </div>

            <div ref={cardFloatingRef} className="glass-floating-card">
              <div className="check-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <strong>Accuracy Matters</strong>
                <p>Engineered for tough industrial standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}