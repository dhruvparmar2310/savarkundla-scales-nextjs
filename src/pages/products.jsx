import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const CATEGORIES = [
    'All',
    'Industrial Scales',
    'Retail & POS',
    'Precision Balances',
    'Heavy Load',
];

const PRODUCTS_DATA = [
    {
        id: 'p1',
        title: 'Heavy Duty Platform Scale',
        category: 'Industrial Scales',
        capacity: '500 kg - 2 Ton',
        accuracy: '50g',
        badge: 'Best Seller',
        desc: 'Rugged structural steel platform designed for tough industrial environments and warehousing operations.',
    },
    {
        id: 'p2',
        title: 'Digital Retail Billing Scale',
        category: 'Retail & POS',
        capacity: '30 kg',
        accuracy: '2g',
        badge: 'Popular',
        desc: 'Dual-display electronic scale equipped with quick thermal price calculation for retail grocery markets.',
    },
    {
        id: 'p3',
        title: 'Micro-Precision Analytical Balance',
        category: 'Precision Balances',
        capacity: '220 g',
        accuracy: '0.001g',
        badge: 'High Accuracy',
        desc: 'Laboratory-grade analytical balance with draft shield and ultra-fast electromagnetic sensor response.',
    },
    {
        id: 'p4',
        title: 'Crane & Suspension Scale',
        category: 'Heavy Load',
        capacity: '5 Ton',
        accuracy: '1 kg',
        badge: 'Heavy Industrial',
        desc: 'Wireless remote-operated industrial crane scale with high-brightness LED display and cast aluminum housing.',
    },
    {
        id: 'p5',
        title: 'Tabletop Commercial Scale',
        category: 'Retail & POS',
        capacity: '50 kg',
        accuracy: '5g',
        badge: 'Standard',
        desc: 'Compact stainless steel pan scale built for daily merchant use, wholesale markets, and sweet shops.',
    },
    {
        id: 'p6',
        title: 'Waterproof Washdown Scale',
        category: 'Industrial Scales',
        capacity: '150 kg',
        accuracy: '10g',
        badge: 'IP68 Rated',
        desc: 'Full stainless steel structure designed for food processing, chemical, and wet environment weighing.',
    },
];

export default function Products() {
    const heroRef = useRef(null);
    const filterRef = useRef(null);
    const gridRef = useRef(null);

    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);

    // Initial Hero & Filter Animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.products-hero-animate',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
            );

            gsap.fromTo(
                '.filter-bar',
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

    // Animate grid cards whenever filter or search query changes
    useEffect(() => {
        if (!gridRef.current) return;

        const cards = gridRef.current.querySelectorAll('.product-card');
        if (cards.length > 0) {
            gsap.fromTo(
                cards,
                { y: 30, opacity: 0, scale: 0.98 },
                { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: 'power2.out' }
            );
        }
    }, [activeCategory, searchQuery]);

    const filteredProducts = PRODUCTS_DATA.filter((item) => {
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
        const matchesSearch =
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <Head>
                <title>Product Catalog | Savarkundla Scales</title>
                <meta
                    name="description"
                    content="Explore our extensive range of precision weighing scales, industrial platform scales, and retail equipment."
                />
            </Head>

            <main className="products-page">
                {/* ---------- HERO SECTION ---------- */}
                <section ref={heroRef} className="products-hero">
                    <div className="container">
                        <div className="products-hero-content">
                            <span className="badge products-hero-animate">Catalog & Solutions</span>
                            <h1 className="products-hero-title products-hero-animate">
                                Engineered for Every <br />
                                <strong>Weighing Application</strong>
                            </h1>
                            <p className="products-hero-subtitle products-hero-animate">
                                From micro-gram laboratory precision to heavy industrial capacities, browse our tested weighing instruments.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ---------- FILTER & SEARCH SECTION ---------- */}
                <section ref={filterRef} className="filter-section">
                    <div className="container">
                        <div className="filter-bar">
                            <div className="search-box">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search products by model or spec..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                {searchQuery && (
                                    <button className="clear-search" onClick={() => setSearchQuery('')}>
                                        ✕
                                    </button>
                                )}
                            </div>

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
                    </div>
                </section>

                {/* ---------- PRODUCTS GRID SECTION ---------- */}
                <section className="products-grid-section">
                    <div className="container">
                        {filteredProducts.length > 0 ? (
                            <div ref={gridRef} className="products-grid">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="product-card">
                                        <div className="product-card-top">
                                            <span className="product-badge">{product.badge}</span>
                                            <span className="product-cat">{product.category}</span>
                                        </div>

                                        <div className="product-image-placeholder">
                                            <div className="placeholder-icon">⚖️</div>
                                        </div>

                                        <div className="product-card-body">
                                            <h3 className="product-title">{product.title}</h3>
                                            <p className="product-desc">{product.desc}</p>

                                            <div className="product-specs">
                                                <div className="spec-item">
                                                    <span>Capacity</span>
                                                    <strong>{product.capacity}</strong>
                                                </div>
                                                <div className="spec-item">
                                                    <span>Accuracy</span>
                                                    <strong>{product.accuracy}</strong>
                                                </div>
                                            </div>

                                            <div className="product-actions">
                                                <button
                                                    className="btn-secondary"
                                                    onClick={() => setSelectedProduct(product)}
                                                >
                                                    View Details
                                                </button>
                                                <Link href="/contact" className="btn-primary-sm">
                                                    Get Quote
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="no-results">
                                <h3>No matching products found</h3>
                                <p>Try adjusting your search query or selecting a different category.</p>
                                <button
                                    className="reset-filter-btn"
                                    onClick={() => {
                                        setActiveCategory('All');
                                        setSearchQuery('');
                                    }}
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* ---------- MODAL POPUP ---------- */}
                {selectedProduct && (
                    <div className="modal-backdrop" onClick={() => setSelectedProduct(null)}>
                        <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
                                ✕
                            </button>
                            <div className="modal-header">
                                <span className="modal-badge">{selectedProduct.badge}</span>
                                <h2>{selectedProduct.title}</h2>
                                <p>{selectedProduct.category}</p>
                            </div>
                            <div className="modal-body">
                                <p>{selectedProduct.desc}</p>
                                <div className="modal-specs-grid">
                                    <div className="m-spec">
                                        <span>Max Capacity</span>
                                        <strong>{selectedProduct.capacity}</strong>
                                    </div>
                                    <div className="m-spec">
                                        <span>Accuracy/Readability</span>
                                        <strong>{selectedProduct.accuracy}</strong>
                                    </div>
                                    <div className="m-spec">
                                        <span>Build Material</span>
                                        <strong>Heavy Stainless Steel</strong>
                                    </div>
                                    <div className="m-spec">
                                        <span>Warranty</span>
                                        <strong>1 Year Standard</strong>
                                    </div>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <Link href="/contact" className="btn-primary">
                                    Request Quotation
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}