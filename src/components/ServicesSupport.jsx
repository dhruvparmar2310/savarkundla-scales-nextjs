import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  ArrowUpRight,
  Wrench,
  Settings2,
  ShieldCheck,
  ClipboardCheck,
  CheckCircle2,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICES = [
  {
    id: 'consultation',
    number: '01',
    title: 'Product Consultation',
    shortTitle: 'Consultation',
    description:
      'Not sure which weighing solution fits your business? We assist in analyzing your exact operational requirements to identify maximum precision equipment aligned with your capacity, compliance, and industrial needs.',
    icon: ClipboardCheck,
    tags: ['Requirement Analysis', 'Product Guidance', 'Expert Advice'],
    deliverables: [
      'Tailored application & load capacity assessment',
      'Environment-specific hardware recommendation',
      'Integration compatibility evaluation',
    ],
  },
  {
    id: 'installation',
    number: '02',
    title: 'Installation & Setup',
    shortTitle: 'Installation',
    description:
      'Get your weighing equipment properly initialized and configured for accurate, seamless day-to-day operation with specialized technical support and precise calibration checks.',
    icon: Settings2,
    tags: ['Setup Assistance', 'System Configuration', 'On-Site Deployment'],
    deliverables: [
      'Precision mounting & platform leveling',
      'Terminal setup and system configuration',
      'On-site operator guidance and usage checks',
    ],
  },
  {
    id: 'repair',
    number: '03',
    title: 'Repair & Maintenance',
    shortTitle: 'Repair',
    description:
      'Ensure uninterrupted workflow with prompt diagnostic troubleshooting, preventative maintenance, and rapid component servicing to keep hardware downtime to an absolute minimum.',
    icon: Wrench,
    tags: ['Troubleshooting', 'Maintenance Support', 'Component Diagnostics'],
    deliverables: [
      'Load cell & indicator hardware diagnostics',
      'Preventative component wear-and-tear audits',
      'Rapid turnaround for operational repairs',
    ],
  },
  {
    id: 'calibration',
    number: '04',
    title: 'Calibration Support',
    shortTitle: 'Calibration',
    description:
      'Uncompromised accuracy starts with exact standards. We provide complete weighing verification, certified test weight checks, and precision calibration support.',
    icon: ShieldCheck,
    tags: ['Accuracy Verification', 'Equipment Health', 'Compliance Standards'],
    deliverables: [
      'Standardized test weight precision checks',
      'Linearity & repeat measurement verification',
      'Calibration documentation & health logging',
    ],
  },
];

export default function ServicesSupport() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const serviceRefs = useRef([]);

  const [activeService, setActiveService] = useState(0);

  const currentService = SERVICES[activeService];
  const CurrentIcon = currentService.icon;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const introTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      introTimeline
        .fromTo(
          section.querySelector('.services-eyebrow'),
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 }
        )
        .fromTo(
          section.querySelector('.services-heading'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          section.querySelector('.services-intro'),
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.5'
        )
        .fromTo(
          serviceRefs.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.35'
        )
        .fromTo(
          contentRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.4'
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleServiceChange = (index) => {
    if (index === activeService) return;

    const content = contentRef.current;

    gsap.to(content, {
      opacity: 0,
      y: 12,
      duration: 0.2,
      ease: 'power2.out',
      onComplete: () => {
        setActiveService(index);

        gsap.fromTo(
          content,
          { opacity: 0, y: -12 },
          { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
        );
      },
    });
  };

  return (
    <section ref={sectionRef} className="services-support-dark">
      {/* Background Lighting */}
      <div className="services-glow services-glow-one" />
      <div className="services-glow services-glow-two" />
      <div className="services-grid-overlay" />

      <div className="container">
        {/* Section Header */}
        <div className="services-header">
          <div>
            <div className="services-eyebrow">
              <span className="services-dot" />
              <span>Beyond the Sale</span>
            </div>

            <h2 className="services-heading">
              Support that keeps <span>you moving.</span>
            </h2>
          </div>

          <p className="services-intro">
            Selecting high-precision weighing hardware is only the beginning. From expert technical consultation to ongoing equipment accuracy, we stand behind every solution.
          </p>
        </div>

        {/* Glassmorphic Interactive Layout */}
        <div className="services-layout">
          {/* Navigation Items (Left Side) */}
          <div className="services-list">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              const isActive = activeService === index;

              return (
                <button
                  key={service.id}
                  ref={(element) => {
                    serviceRefs.current[index] = element;
                  }}
                  type="button"
                  className={`service-item ${isActive ? 'active' : ''}`}
                  onClick={() => handleServiceChange(index)}
                >
                  <span className="service-number">{service.number}</span>

                  <span className="service-item-icon">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>

                  <span className="service-item-title">{service.title}</span>

                  <span className="service-item-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Full-Width Detail Content (Right Side) */}
          <div className="service-detail">
            <div ref={contentRef} className="service-detail-content">
              {/* Top Banner Meta */}
              <div className="detail-top-bar">
                <div className="service-icon-badge">
                  <CurrentIcon size={24} strokeWidth={1.5} />
                </div>
                <span className="service-detail-number">
                  PHASE {currentService.number} OF 04
                </span>
              </div>

              <h3>{currentService.title}</h3>

              <p className="detail-description">{currentService.description}</p>

              {/* Key Deliverables Block */}
              <div className="deliverables-block">
                <span className="block-label">Key Highlights & Deliverables</span>
                <ul className="deliverables-list">
                  {currentService.deliverables.map((item, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="check-icon" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Tags & Action Link Footer */}
              <div className="detail-footer">
                <div className="service-tags">
                  {currentService.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link href="/contact" className="service-link">
                  <span>Talk to our technical team</span>
                  <span className="service-link-icon">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}