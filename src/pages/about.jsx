import { useEffect, useRef } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { 
  ShieldCheck, 
  Cpu, 
  Compass, 
  Award, 
  CheckCircle2, 
  ArrowUpRight, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const STATS = [
  { value: 30, suffix: '+', label: 'Years of Precision Engineering' },
  { value: 15, suffix: 'K+', label: 'Deployments Across India' },
  { value: 600, suffix: '+', label: 'Certified Product Variants' },
  { value: 99.9, suffix: '%', label: 'Calibration Standard Met' },
];

const VALUES = [
  {
    number: '01',
    icon: Cpu,
    title: 'Micron-Level Precision',
    description: 'Every system integrates high-stability strain gauge load cells and ultra-responsive micro-controllers calibrated strictly to Legal Metrology standards.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Industrial Heavy Build',
    description: 'Engineered with IP-rated rugged enclosures to withstand continuous, corrosive factory floors, dusty agricultural hubs, and high-volume logistics yards.',
  },
  {
    number: '03',
    icon: Compass,
    title: 'Uncompromised Support',
    description: 'We partner with you for the long haul—offering certified stamping, rapid on-site calibration, and immediate technical field support.',
  },
];

const MILESTONES = [
  { year: '1995', title: 'Foundational Era', desc: 'Pioneered regional mechanical weighing systems in Siddiamber Bazar, Hyderabad.' },
  { year: '2008', title: 'Digital Revolution', desc: 'Introduced high-accuracy electronic indicators and laboratory micro-balances.' },
  { year: '2018', title: 'Industrial Heavyweights', desc: 'Expanded into heavy-capacity weighbridges, platform scales, and custom automated lines.' },
  { year: 'Present', title: 'Smart Metrology', desc: 'Integrating cloud sync, POS billing integrations, and IoT diagnostic capabilities into next-gen weighing platforms.' },
];

export default function AboutUs() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const statsRef = useRef(null);
  const storyRef = useRef(null);
  const valuesRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ---------------- HERO TEXT ANIMATIONS ----------------
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.2 } });
      heroTl
        .fromTo('.hero-badge-wrap', { opacity: 0, y: 15 }, { opacity: 1, y: 0, delay: 0.1 })
        .fromTo('.reveal-text', { y: '110%' }, { y: '0%', stagger: 0.12 }, '-=0.8')
        .fromTo('.hero-subtitle', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6')
        .fromTo('.hero-cta-group', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.6');

      // ---------------- STATS COUNTER & CARDS ----------------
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
        '.premium-stat-card',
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
        '.story-mask-text',
        { y: '100%' },
        {
          y: '0%',
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.story-fade-in',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top 70%',
          },
        }
      );

      // ---------------- VALUES CARDS ----------------
      gsap.fromTo(
        '.premium-value-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: valuesRef.current,
            start: 'top 80%',
          },
        }
      );

      // ---------------- TIMELINE CARDS ----------------
      gsap.fromTo(
        '.premium-timeline-card',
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
        <title>About Us | Savarkundla Scales - Precision Engineering Metrology</title>
        <meta
          name="description"
          content="Learn about Savarkundla Scales - 30+ years of leaders in industrial measurement tools and precision scales."
        />
      </Head>

      <main ref={pageRef} className="premium-about-page">

        {/* =================================================================
           2. STORY SECTION
           ================================================================= */}
        <section ref={storyRef} className="story-section">
          <div className="container story-grid">
            <div className="story-media-wrap story-fade-in">
              <div className="metallic-card-container">
                <div className="card-ambient-glow" />
                <div className="blueprint-circle ring-1" />
                <div className="blueprint-circle ring-2" />
                <span className="certified-watermark">GOVT. STAMPED & CERTIFIED</span>
                
                <div className="floating-trust-card">
                  <Award size={24} className="trust-icon" />
                  <div className="trust-text">
                    <strong>Legal Metrology Certified</strong>
                    <span>Full Calibration Compliance</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="story-content-wrap">
              <span className="eyebrow-tag story-fade-in">OUR HERITAGE & MISSION</span>
              
              <h2 className="story-heading">
                <div className="mask-line">
                  <span className="story-mask-text">Bridging Craftsmanship</span>
                </div>
                <div className="mask-line">
                  <span className="story-mask-text text-accent">With Modern Metrology</span>
                </div>
              </h2>

              <p className="story-body story-fade-in">
                Based out of Siddiamber Bazar, Hyderabad, <strong>Savarkundla Scales</strong> was founded on an absolute commitment: eliminating measurement variance across trade and industry. Over three decades, we have evolved into a complete partner for commercial, laboratory, and heavy industrial scale tech.
              </p>
              
              <p className="story-body story-fade-in">
                From micro-gram precision diamond balances to 100-ton industrial weighbridges, every piece of equipment undergoes strict multi-stage calibration before field deployment.
              </p>

              <div className="key-pillars-list story-fade-in">
                <div className="pillar-row">
                  <CheckCircle2 size={18} className="pillar-icon" />
                  <span>Government Stamping & On-site Calibration</span>
                </div>
                <div className="pillar-row">
                  <CheckCircle2 size={18} className="pillar-icon" />
                  <span>Heavy-Duty Industrial Grade Load Cells</span>
                </div>
                <div className="pillar-row">
                  <CheckCircle2 size={18} className="pillar-icon" />
                  <span>ERP & POS Direct Software Integration</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
           3. TIMELINE SECTION
           ================================================================= */}
        <section ref={timelineRef} className="timeline-section">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow-tag">HERITAGE TIMELINE</span>
              <h2 className="section-title">Milestones That Defined Us</h2>
            </div>

            <div className="timeline-grid">
              {MILESTONES.map((item, idx) => (
                <div key={idx} className="premium-timeline-card">
                  <div className="timeline-badge">{item.year}</div>
                  <h3 className="timeline-card-title">{item.title}</h3>
                  <p className="timeline-card-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
           4. VALUES SECTION
           ================================================================= */}
        <section ref={valuesRef} className="values-section">
          <div className="container">
            <div className="section-head center">
              <span className="eyebrow-tag">CORE VALUES</span>
              <h2 className="section-title">Engineered for absolute accuracy</h2>
            </div>

            <div className="values-grid">
              {VALUES.map((val, i) => {
                const IconComponent = val.icon;
                return (
                  <div key={i} className="premium-value-card">
                    <div className="card-top">
                      <span className="val-index">{val.number}</span>
                      <div className="icon-badge">
                        <IconComponent size={20} />
                      </div>
                    </div>
                    <h3 className="val-title">{val.title}</h3>
                    <p className="val-desc">{val.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================
           5. CTA BANNER
           ================================================================= */}
        <section className="cta-section">
          <div className="container">
            <div className="cta-glass-banner">
              <div className="cta-glow-bg" />
              <div className="cta-text">
                <h2>Require a Custom Weighing Solution?</h2>
                <p>Talk to our metrology engineers for custom capacity engineering, ERP integration, or bulk orders.</p>
              </div>
              <Link href="/contact" className="btn-glow-primary">
                <span>Get Tailored Quote</span>
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}