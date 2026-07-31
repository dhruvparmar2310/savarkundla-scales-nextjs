import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const BRANDS = [
    { name: 'Sathyam Scales', logo: '/images/main-logo.webp' },
    { name: 'Contech Instruments', logo: '/images/contech-logo.png' },
    { name: 'Essae', logo: '/images/Essae-HR-Logo.png' },
    { name: 'Jackson Electronics', logo: '/images/jackson-logo.jpg' },
    { name: 'Prime Instruments', logo: '/images/prime-instruments-logo.jpg' },
    { name: 'Phoenix', logo: '/images/phoenix-logo.jpeg' },
];

export default function TrustedBrands() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                section.querySelectorAll('.brand-reveal'),
                { y: 35, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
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
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="trusted-brands-dark-section">
            {/* Atmospheric Backlighting & Dark Grid */}
            <div className="corner-glow glow-top-left" />
            <div className="corner-glow glow-bottom-right" />
            <div className="dark-grid-overlay" />

            <div className="container">
                <div className="brands-split-container">
                    {/* LEFT COLUMN: Section Badge, Title & Description */}
                    <div className="brands-header">
                        <div className="brand-reveal category-badge">
                            <span className="badge-dot" />
                            <span>Industry Partnerships</span>
                        </div>
                        <h2 className="brand-reveal main-heading">
                            Quality equipment. <br />
                            <span>Proven brands.</span>
                        </h2>
                        <p className="brand-reveal lead-subtitle">
                            We partner with industry-leading manufacturers to deliver dependable weighing accuracy across commercial and industrial operations.
                        </p>
                    </div>

                    {/* RIGHT COLUMN: Modern Dark Bento Grid */}
                    <div className="brands-grid-wrapper brand-reveal">
                        <div className="brands-grid">
                            {BRANDS.map((brand, idx) => (
                                <div key={`${brand.name}-${idx}`} className="grid-cell">
                                    <div className="cell-inner-glow" />
                                    <img
                                        src={brand.logo}
                                        alt={`${brand.name} logo`}
                                        className="brand-logo"
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}