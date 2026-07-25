import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const CATEGORIES = ['All', 'Showroom', 'Products', 'Installations', 'Manufacturing'];

const GALLERY_ITEMS = [
    {
        id: 'g1',
        title: 'Main Showroom Display',
        category: 'Showroom',
        aspect: 'tall', // Controls masonry vertical height
        caption: 'Inside our Siddiamber Bazar display center showcasing retail & commercial scales.',
    },
    {
        id: 'g2',
        title: 'Industrial Heavy Platform Scale',
        category: 'Products',
        aspect: 'wide',
        caption: 'Heavy-duty steel platform scale built for warehouse operations.',
    },
    {
        id: 'g3',
        title: 'Factory Installation Site',
        category: 'Installations',
        aspect: 'square',
        caption: 'On-site installation and calibration of a 2-Ton platform scale.',
    },
    {
        id: 'g4',
        title: 'Precision Balance Assembly',
        category: 'Manufacturing',
        aspect: 'tall',
        caption: 'Meticulous assembly and sensor calibration for micro-gram balances.',
    },
    {
        id: 'g5',
        title: 'Retail POS Scale Setup',
        category: 'Showroom',
        aspect: 'square',
        caption: 'Dual-display electronic billing scale on demonstration.',
    },
    {
        id: 'g6',
        title: 'Crane Scale Load Testing',
        category: 'Installations',
        aspect: 'wide',
        caption: 'Testing wireless suspension crane scales under max capacity.',
    },
    {
        id: 'g7',
        title: 'Custom Stainless Steel Scale',
        category: 'Products',
        aspect: 'tall',
        caption: 'IP68 waterproof washdown scale engineered for food processing plants.',
    },
    {
        id: 'g8',
        title: 'Quality Check & Calibration',
        category: 'Manufacturing',
        aspect: 'square',
        caption: 'Every unit undergoes multi-point testing prior to delivery.',
    },
];

export default function Gallery() {
    const heroRef = useRef(null);
    const filterRef = useRef(null);
    const gridRef = useRef(null);

    const [activeCategory, setActiveCategory] = useState('All');
    const [selectedItem, setSelectedItem] = useState(null);

    // Entrance animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.gallery-hero-animate',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
            );

            gsap.fromTo(
                '.category-pills',
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: filterRef.current,
                        start: 'top 85%',
                    },
                }
            );
        });

        return () => ctx.revert();
    }, []);

    // Re-animate masonry items on category filter change
    useEffect(() => {
        if (!gridRef.current) return;

        const items = gridRef.current.querySelectorAll('.gallery-card');
        if (items.length > 0) {
            gsap.fromTo(
                items,
                { y: 30, opacity: 0, scale: 0.96 },
                { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
            );
        }
    }, [activeCategory]);

    const filteredItems = GALLERY_ITEMS.filter(
        (item) => activeCategory === 'All' || item.category === activeCategory
    );

    return (
        <>
            <Head>
                <title>Gallery | Savarkundla Scales</title>
                <meta
                    name="description"
                    content="Explore images of our showroom, high-precision products, and industrial installations."
                />
            </Head>

            <main className="gallery-page">
                {/* ---------- HERO SECTION ---------- */}
                <section ref={heroRef} className="gallery-hero">
                    <div className="container">
                        <div className="gallery-hero-content">
                            <span className="badge gallery-hero-animate">Visual Showcase</span>
                            <h1 className="gallery-hero-title gallery-hero-animate">
                                Precision in Action: <br />
                                <strong>Our Gallery</strong>
                            </h1>
                            <p className="gallery-hero-subtitle gallery-hero-animate">
                                Take a look behind the scenes at our Siddiamber Bazar showroom, manufacturing quality checks, and real-world industrial installations.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ---------- FILTER SECTION ---------- */}
                <section ref={filterRef} className="filter-section">
                    <div className="container">
                        <div className="category-pills">
                            {CATEGORIES.map((cat, idx) => (
                                <button
                                    key={idx}
                                    className={`pill-btn ${activeCategory === cat ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(cat)}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------- MASONRY GRID SECTION ---------- */}
                <section className="gallery-grid-section">
                    <div className="container">
                        <div ref={gridRef} className="masonry-grid">
                            {filteredItems.map((item) => (
                                <div
                                    key={item.id}
                                    className={`gallery-card aspect-${item.aspect}`}
                                    onClick={() => setSelectedItem(item)}
                                >
                                    <div className="gallery-card-inner">
                                        <div className="image-placeholder">
                                            <span className="placeholder-tag">{item.category}</span>
                                        </div>
                                        <div className="gallery-card-overlay">
                                            <span className="card-cat">{item.category}</span>
                                            <h3 className="card-title">{item.title}</h3>
                                            <span className="view-btn">
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="11" cy="11" r="8" />
                                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                                    <line x1="11" y1="8" x2="11" y2="14" />
                                                    <line x1="8" y1="11" x2="14" y2="11" />
                                                </svg>
                                                Zoom
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------- LIGHTBOX MODAL ---------- */}
                {selectedItem && (
                    <div className="lightbox-backdrop" onClick={() => setSelectedItem(null)}>
                        <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
                            <button className="lightbox-close" onClick={() => setSelectedItem(null)}>
                                ✕
                            </button>
                            <div className="lightbox-image-wrap">
                                <div className="lightbox-placeholder">
                                    <span>{selectedItem.category}</span>
                                </div>
                            </div>
                            <div className="lightbox-caption">
                                <span className="lightbox-badge">{selectedItem.category}</span>
                                <h2>{selectedItem.title}</h2>
                                <p>{selectedItem.caption}</p>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}