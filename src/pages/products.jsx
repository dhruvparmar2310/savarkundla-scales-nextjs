import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
    Scale,
    Search,
    ShieldCheck,
    ArrowRight,
    X,
    Layers
} from 'lucide-react';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const WEBSITE_URL = "https://savarkundla-scales.vercel.app";
const BRANDS_DATA = [
    {
        slug: "sathyam-digital-scale",
        name: "Sathyam Digital Scale",
        theme: {
            primary: "#1E88E5",
            primaryDark: "#1565C0",
            glow: "rgba(30, 136, 229, 0.25)",
            badgeBg: "rgba(30, 136, 229, 0.12)",
            borderGlow: "rgba(30, 136, 229, 0.35)",
            heroGradient: "linear-gradient(180deg, #060b18 0%, #0a1428 100%)"
        },
        shortDescription: "Manufacturer of digital weighing scales for retail, industrial and commercial applications.",
        about: {
            badge: "AUTHORIZED PARTNER BRAND",
            title: "Precision You Can Trust",
            description: "Sathyam Digital Scale manufactures reliable and accurate weighing solutions including platform scales, bench scales and poultry weighing machines."
        },
        categories: [
            "All",
            "Platform Scales",
            "Bench Scales",
            "Mini Scales",
            "Poultry Scales",
            "Table Top Scales"
        ],
        products: [
            {
                id: 'sat-1',
                name: "Deluxe Checkered Platform Scale",
                category: "Platform Scales",
                capacity: "300 kg - 500 kg",
                accuracy: "50g",
                badge: "Heavy Duty",
                desc: "Heavy checkered structural steel platform built for rugged industrial warehouses and wholesale grain storage.",
                image: "/images/brands/satiyam/Deluxe-Checkered-Platform-Scale.png"
            },
            {
                id: 'sat-2',
                name: "Digital Platform Weighing Scale",
                category: "Platform Scales",
                capacity: "150 kg - 300 kg",
                accuracy: "20g",
                badge: "Best Seller",
                desc: "High-precision digital display platform scale designed for heavy commercial shipping and manufacturing floors.",
                image: "/images/brands/satiyam/Digital-Platform-Weighing-Scale.png"
            },
            {
                id: 'sat-3',
                name: "Premium Bench Scale with Grill",
                category: "Bench Scales",
                capacity: "50 kg - 100 kg",
                accuracy: "10g",
                badge: "Industrial",
                desc: "Reinforced bench scale featuring protective back-grill support for safe bagging and packaging operations.",
                image: "/images/brands/satiyam/Premium_Bench_Scale_with_Grill.png"
            },
            {
                id: 'sat-4',
                name: "Regular Mini MS Balance",
                category: "Mini Scales",
                capacity: "10 kg - 30 kg",
                accuracy: "2g",
                badge: "Compact",
                desc: "Compact mild-steel balance engineered for retail grocery counters, sweet shops, and daily merchant billing.",
                image: "/images/brands/satiyam/Regular_Mini_Ms_Balance.png"
            },
            {
                id: 'sat-5',
                name: "Economy Poultry Weighing Scale",
                category: "Poultry Scales",
                capacity: "30 kg",
                accuracy: "5g",
                badge: "Specialized",
                desc: "Specialized hanging and pan layout tailored for live poultry weighing with stable lock indicators.",
                image: "/images/brands/satiyam/SATHYAM-Economy-Poultry-Weighing-Scale.png"
            },
            {
                id: 'sat-6',
                name: "Premium TT Scale Flatpan",
                category: "Table Top Scales",
                capacity: "30 kg",
                accuracy: "1g",
                badge: "High Precision",
                desc: "Sleek flatpan tabletop balance with dual red LED customer and operator displays.",
                image: "/images/brands/satiyam/sathyam-premium-tt-scale-flatpan-2223356391-xbh5zxas.png"
            }
        ]
    },
    {
        slug: "phoenix-true-way-to-weigh",
        name: "Phoenix True Way To Weigh",

        theme: {
            primary: "#1E88E5",
            primaryDark: "#1565C0",
            glow: "rgba(30,136,229,0.25)",
            badgeBg: "rgba(30,136,229,0.12)",
            borderGlow: "rgba(30,136,229,0.35)",
            heroGradient:
                "linear-gradient(180deg, #071321 0%, #0D1E33 100%)"
        },

        shortDescription:
            "Phoenix by Nitiraj Engineers Ltd. manufactures premium electronic weighing scales for commercial, industrial and healthcare applications.",

        about: {
            badge: "AUTHORIZED PARTNER BRAND",
            title: "India's Trusted Weighing Solutions",
            description:
                "Phoenix is the flagship weighing scale brand of Nitiraj Engineers Ltd., offering highly accurate electronic weighing solutions for retail stores, warehouses, industries, hospitals and commercial establishments. Every product is engineered for reliability, durability and long-lasting precision."
        },

        categories: [
            "All",
            "Adult Weighing Scales",
            "Hanging Scales",
            "Heavy Duty Platform Scales",
            "Bench Scales",
            "Tabletop Scales"
        ],

        products: [
            {
                id: "phx-1",
                name: "Adult Weighing Scale",
                category: "Adult Weighing Scales",
                capacity: "180 kg",
                accuracy: "100g",
                badge: "Healthcare",
                desc: "Digital personal weighing scale suitable for hospitals, clinics, gyms and healthcare facilities with high measurement accuracy.",
                image: "/images/brands/phoenix/adult-weighing-scale.png"
            },

            {
                id: "phx-2",
                name: "Hanging Scale",
                category: "Hanging Scales",
                capacity: "50 kg - 300 kg",
                accuracy: "10g",
                badge: "Commercial",
                desc: "Heavy-duty electronic hanging scale designed for agricultural markets, warehouses, fisheries and industrial material weighing.",
                image: "/images/brands/phoenix/hanging-scale.png"
            },

            {
                id: "phx-3",
                name: "NHS Hanging Scale",
                category: "Hanging Scales",
                capacity: "100 kg - 300 kg",
                accuracy: "20g",
                badge: "Industrial",
                desc: "High-strength NHS series hanging scale featuring bright LED display, rechargeable battery and durable metal construction.",
                image: "/images/brands/phoenix/NHS-hanging-scale.png"
            },

            {
                id: "phx-4",
                name: "Heavy Duty Platform Scale",
                category: "Heavy Duty Platform Scales",
                capacity: "300 kg - 1000 kg",
                accuracy: "50g",
                badge: "Heavy Duty",
                desc: "Industrial platform weighing scale built for factories, logistics centres and warehouses requiring reliable heavy-load measurements.",
                image: "/images/brands/phoenix/heavy-duty-platform-scale.png"
            },

            {
                id: "phx-5",
                name: "Premium Bench Scale (NBW Series)",
                category: "Bench Scales",
                capacity: "30 kg - 150 kg",
                accuracy: "5g",
                badge: "Best Seller",
                desc: "Premium stainless steel bench weighing scale with high-precision load cell, ideal for packaging, manufacturing and retail applications.",
                image: "/images/brands/phoenix/Premium_Bench_Scale_NBW_Series.png"
            },

            {
                id: "phx-6",
                name: "Smart Tabletop Scale",
                category: "Tabletop Scales",
                capacity: "15 kg - 30 kg",
                accuracy: "1g",
                badge: "High Precision",
                desc: "Compact commercial tabletop scale featuring dual display, rechargeable battery and fast, accurate weighing for retail counters.",
                image: "/images/brands/phoenix/Smart-tabletop.png"
            }
        ]
    },
    {
        slug: "jackson-electronics",
        name: "Jackson Electronics",
        theme: {
            primary: "#FFB300",
            primaryDark: "#FF8F00",
            glow: "rgba(255, 179, 0, 0.25)",
            badgeBg: "rgba(255, 179, 0, 0.15)",
            borderGlow: "rgba(255, 179, 0, 0.4)",
            heroGradient: "linear-gradient(180deg, #120e06 0%, #1a1408 100%)"
        },
        shortDescription: "Reliable digital weighing scales for commercial, retail and industrial use.",
        about: {
            badge: "AUTHORIZED PARTNER BRAND",
            title: "Reliable Every Day",
            description: "Jackson Electronics offers high-quality electronic weighing scales with durable construction and accurate measurements."
        },
        categories: [
            "All",
            "Platform Scales",
            "Mini Scales",
            "Bench Scales",
            "Pole Scales",
            "Poultry Scales"
        ],
        products: [
            {
                id: 'jac-1',
                name: "200 KG Industrial Scale",
                category: "Platform Scales",
                capacity: "200 kg",
                accuracy: "20g",
                badge: "Heavy Duty",
                desc: "High-capacity commercial scale with overload protection and heavy gauge steel checkered top.",
                image: "/images/brands/jackson/200kg.png"
            },
            {
                id: 'jac-2',
                name: "Economy Poultry Weighing Scale",
                category: "Poultry Scales",
                capacity: "30 kg",
                accuracy: "5g",
                badge: "Popular",
                desc: "Reliable poultry weighing device with quick weight stabilization in active farming environments.",
                image: "/images/brands/jackson/Economy-Poultry-Weighing-Scale.png"
            },
            {
                id: 'jac-3',
                name: "Compact Mini Scale",
                category: "Mini Scales",
                capacity: "20 kg",
                accuracy: "2g",
                badge: "Portable",
                desc: "Lightweight and easily portable digital mini scale equipped with rechargeable battery backup.",
                image: "/images/brands/jackson/mini-scale.png"
            },
            {
                id: 'jac-4',
                name: "Regular Mini MS Balance (Blue)",
                category: "Mini Scales",
                capacity: "30 kg",
                accuracy: "5g",
                badge: "Retail Choice",
                desc: "Classic blue powder-coated mild steel balance built for heavy daily retail usage.",
                image: "/images/brands/jackson/Regular_Mini_Ms_Balance-blue.png"
            },
            {
                id: 'jac-5',
                name: "Regular Mini MS Balance (Orange)",
                category: "Mini Scales",
                capacity: "30 kg",
                accuracy: "5g",
                badge: "High Visibility",
                desc: "High-visibility safety orange finish MS balance designed for busy wholesale godowns.",
                image: "/images/brands/jackson/Regular_Mini_Ms_Balance-orange.png"
            },
            {
                id: 'jac-6',
                name: "Regular Mini MS Balance (Yellow)",
                category: "Mini Scales",
                capacity: "30 kg",
                accuracy: "5g",
                badge: "Standard",
                desc: "Standard bright yellow corrosion-resistant commercial scale for general trading.",
                image: "/images/brands/jackson/Regular_Mini_Ms_Balance-yellow.png"
            },
            {
                id: 'jac-7',
                name: "Table Top Pole Scale (Blue)",
                category: "Pole Scales",
                capacity: "30 kg",
                accuracy: "2g",
                badge: "Dual Display",
                desc: "Elevated pole display tabletop scale allowing customers clear line-of-sight reading during billing.",
                image: "/images/brands/jackson/Table_Top_Pole_Scales-blue.png"
            },
            {
                id: 'jac-8',
                name: "Table Top Pole Scale (White)",
                category: "Pole Scales",
                capacity: "30 kg",
                accuracy: "2g",
                badge: "Clean Tech",
                desc: "Sleek white finish pole-display scale ideal for confectionery shops and dry fruits outlets.",
                image: "/images/brands/jackson/Table_Top_Pole_Scales-white.png"
            }
        ]
    }
];

export default function ProductsPage () {
    const heroRef = useRef(null);
    const catalogRef = useRef(null);
    const gridRef = useRef(null);

    const [activeBrandSlug, setActiveBrandSlug] = useState('sathyam-digital-scale');
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);

    const currentBrand = BRANDS_DATA.find(b => b.slug === activeBrandSlug) || BRANDS_DATA[0];

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.hero-anim-item',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
            );
        });
        return () => ctx.revert();
    }, [activeBrandSlug]);

    useEffect(() => {
        if (!gridRef.current) return;
        const cards = gridRef.current.querySelectorAll('.industrial-product-card');
        if (cards.length > 0) {
            gsap.fromTo(
                cards,
                { y: 30, opacity: 0, scale: 0.98 },
                { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
            );
        }
    }, [activeBrandSlug, activeCategory, searchQuery]);

    const filteredProducts = currentBrand.products.filter((item) => {
        const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <>
            <Head>
                <title>
                    Digital Weighing Scales | Platform, Bench, Hanging & Table Top Scales | Savarkundla Scales
                </title>

                <meta
                    name="description"
                    content="Browse premium digital weighing scales from Phoenix, Sathyam Digital Scale and Jackson Electronics. Explore platform scales, bench scales, tabletop scales, hanging scales, adult weighing scales and industrial weighing machines in Hyderabad."
                />

                <meta
                    name="keywords"
                    content="
Digital Weighing Scales,
Platform, Bench, Hanging & Table Top Scales,
Phoenix, Sathyam Digital Scale, Jackson Electronics,
Savarkundla Scales,
Savarkundla Scales Hyderabad,
Digital weighing scales,
Electronic weighing machine,
Industrial weighing scale,
Commercial weighing scale,
Platform weighing scale,
Heavy duty platform scale,
Bench weighing scale,
Table top weighing scale,
Tabletop weighing machine,
Mini weighing scale,
Hanging weighing scale,
Adult weighing scale,
Retail weighing scale,
Warehouse weighing scale,
Legal Metrology weighing scale,
Digital weighing machine,
Industrial weighing machine,
Phoenix weighing scale,
Phoenix True Way To Weigh,
Sathyam Digital Scale,
Jackson Electronics,
Best weighing scale,
Weighing scale supplier Hyderabad,
Weighing scale dealer Hyderabad,
Digital weighing scale near me,
Platform weighing scale near me,
Industrial weighing machine near me,
Commercial weighing scale near me,
Electronic weighing scale near me,
Buy weighing scale Hyderabad,
Buy digital weighing machine,
Weighing scale shop near me
"
                />

                <meta name="author" content="Savarkundla Scales" />
                <meta name="robots" content="index,follow,max-image-preview:large" />

                <link rel="canonical" href={`${WEBSITE_URL}/products`} />
                <link rel="icon" href="/favicon.ico" sizes="any" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_IN" />
                <meta
                    property="og:title"
                    content="Digital Weighing Scales | Savarkundla Scales"
                />
                <meta
                    property="og:description"
                    content="Explore industrial, commercial and retail weighing scales from Phoenix, Sathyam and Jackson. Platform scales, hanging scales, tabletop scales, bench scales and more."
                />
                <meta
                    property="og:url"
                    content={`${WEBSITE_URL}/products`}
                />
                <meta
                    property="og:site_name"
                    content="Savarkundla Scales"
                />
                <meta
                    property="og:image"
                    content={`${WEBSITE_URL}/images/main-logo.png`}
                />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content="Digital Weighing Scales | Savarkundla Scales"
                />
                <meta
                    name="twitter:description"
                    content="Browse premium weighing scales from trusted brands in Hyderabad."
                />
                <meta
                    name="twitter:image"
                    content={`${WEBSITE_URL}/images/main-logo.png`}
                />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify([
                            {
                                "@context": "https://schema.org",
                                "@type": "CollectionPage",
                                "@id": `${WEBSITE_URL}/products`,
                                "url": `${WEBSITE_URL}/products`,
                                "name": "Digital Weighing Scales",
                                "description": "Browse industrial, commercial and retail weighing scales from trusted brands."
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "ItemList",
                                "name": "Weighing Scale Categories",
                                "itemListElement": [
                                    {
                                        "@type": "ListItem",
                                        "position": 1,
                                        "name": "Platform Weighing Scales"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 2,
                                        "name": "Bench Weighing Scales"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 3,
                                        "name": "Table Top Weighing Scales"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 4,
                                        "name": "Mini Weighing Scales"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 5,
                                        "name": "Hanging Weighing Scales"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 6,
                                        "name": "Adult Weighing Scales"
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 7,
                                        "name": "Heavy Duty Platform Scales"
                                    }
                                ]
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "Organization",
                                "name": "Savarkundla Scales",
                                "url": WEBSITE_URL,
                                "logo": `${WEBSITE_URL}/images/main-logo.png`
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "BreadcrumbList",
                                "itemListElement": [
                                    {
                                        "@type": "ListItem",
                                        "position": 1,
                                        "name": "Home",
                                        "item": WEBSITE_URL
                                    },
                                    {
                                        "@type": "ListItem",
                                        "position": 2,
                                        "name": "Products",
                                        "item": `${WEBSITE_URL}/products`
                                    }
                                ]
                            }
                        ])
                    }}
                />
            </Head>

            <main
                className="industrial-catalog-page"
                style={{
                    '--brand-primary': currentBrand.theme.primary,
                    '--brand-primary-dark': currentBrand.theme.primaryDark,
                    '--brand-glow': currentBrand.theme.glow,
                    '--brand-badge-bg': currentBrand.theme.badgeBg,
                    '--brand-border-glow': currentBrand.theme.borderGlow,
                }}
            >
                {/* ================= HERO SECTION ================= */}
                <section ref={heroRef} className="catalog-hero" style={{ background: currentBrand.theme.heroGradient }}>
                    <div className="hero-glow-bg" style={{ background: `radial-gradient(circle, ${currentBrand.theme.glow} 0%, transparent 70%)` }} />
                    <div className="container hero-container">
                        <div className="hero-badge hero-anim-item">
                            <ShieldCheck size={16} />
                            <span>Legal Metrology Verified Inventory</span>
                        </div>
                        <h1 className="hero-title hero-anim-item">
                            Precision Engineering Across <br />
                            <span className="text-gradient">Leading Manufacturing Brands</span>
                        </h1>
                        <p className="hero-subtitle hero-anim-item">
                            Browse high-performance weighing instruments built for heavy industrial yards, commercial retail counters, and strict laboratory accuracy.
                        </p>

                        <div className="brand-switcher-pills hero-anim-item">
                            {BRANDS_DATA.map((brand) => (
                                <button
                                    key={brand.slug}
                                    className={`brand-tab-btn ${activeBrandSlug === brand.slug ? 'active' : ''}`}
                                    onClick={() => {
                                        setActiveBrandSlug(brand.slug);
                                        setActiveCategory('All');
                                        setSearchQuery('');
                                    }}
                                >
                                    <Layers size={16} />
                                    <span>{brand.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= BRAND BANNER / ABOUT INFO ================= */}
                <section className="brand-info-section">
                    <div className="container">
                        <div className="brand-highlight-card">
                            <div className="brand-info-content">
                                <span className="brand-badge-sm">{currentBrand.about.badge}</span>
                                <h2>{currentBrand.about.title}</h2>
                                <p>{currentBrand.about.description}</p>
                            </div>
                            <div className="brand-stats-row">
                                <div className="b-stat">
                                    <strong>{currentBrand.products.length}+</strong>
                                    <span>Verified Models</span>
                                </div>
                                <div className="b-stat">
                                    <strong>100%</strong>
                                    <span>Stamped</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= FILTER & SEARCH BAR ================= */}
                <section ref={catalogRef} className="catalog-controls-section">
                    <div className="container">
                        <div className="catalog-controls">
                            <div className="catalog-search-box">
                                <Search size={18} className="search-icon" />
                                <input
                                    type="text"
                                    placeholder={`Search ${currentBrand.name} models...`}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                {searchQuery && (
                                    <button className="clear-btn" onClick={() => setSearchQuery('')}>
                                        <X size={14} />
                                    </button>
                                )}
                            </div>

                            <div className="category-scroll-wrapper">
                                {currentBrand.categories.map((cat, idx) => (
                                    <button
                                        key={idx}
                                        className={`cat-pill ${activeCategory === cat ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(cat)}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ================= PRODUCTS GRID ================= */}
                <section className="products-showcase-section">
                    <div className="container">
                        {filteredProducts.length > 0 ? (
                            <div ref={gridRef} className="industrial-grid">
                                {filteredProducts.map((product) => (
                                    <div key={product.id} className="industrial-product-card">
                                        <div className="card-header-meta">
                                            <span className="product-tag">{product.badge}</span>
                                            <span className="product-cat-tag">{product.category}</span>
                                        </div>

                                        <div className="product-image-frame">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                width={400}
                                                height={300}
                                                className="prod-img"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />
                                            {/* <div className="img-fallback-icon">
                                                <Scale size={36} />
                                            </div> */}
                                        </div>

                                        <div className="product-card-details">
                                            <h3>{product.name}</h3>
                                            <p>{product.desc}</p>

                                            <div className="specs-pill-grid">
                                                <div className="spec-box">
                                                    <span>Capacity</span>
                                                    <strong>{product.capacity}</strong>
                                                </div>
                                                <div className="spec-box">
                                                    <span>Accuracy</span>
                                                    <strong>{product.accuracy}</strong>
                                                </div>
                                            </div>

                                            <div className="card-action-buttons">
                                                <button
                                                    className="btn-outline-spec"
                                                    onClick={() => setSelectedProduct(product)}
                                                >
                                                    <span>Quick Specs</span>
                                                </button>
                                                <Link href="/contact" className="btn-solid-quote">
                                                    <span>Get Quote</span>
                                                    <ArrowRight size={15} />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-catalog-state">
                                <Scale size={48} />
                                <h3>No matching scales found</h3>
                                <p>Try clearing your search query or switching category filters.</p>
                                <button
                                    className="btn-reset-filters"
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

                {/* ================= QUICK SPECS MODAL ================= */}
                {selectedProduct && (
                    <div className="modal-backdrop-blur" onClick={() => setSelectedProduct(null)}>
                        <div className="modal-dialog-box" onClick={(e) => e.stopPropagation()}>
                            <button className="modal-close-x" onClick={() => setSelectedProduct(null)}>
                                <X size={18} />
                            </button>

                            <div className="modal-heading-group">
                                <span className="modal-badge-tag">{selectedProduct.badge}</span>
                                <h2>{selectedProduct.name}</h2>
                                <p>{currentBrand.name} — {selectedProduct.category}</p>
                            </div>

                            <div className="modal-content-body">
                                <p>{selectedProduct.desc}</p>

                                <div className="modal-specs-table">
                                    <div className="m-row">
                                        <span>Weighing Capacity</span>
                                        <strong>{selectedProduct.capacity}</strong>
                                    </div>
                                    <div className="m-row">
                                        <span>Readability / Accuracy</span>
                                        <strong>{selectedProduct.accuracy}</strong>
                                    </div>
                                    <div className="m-row">
                                        <span>Calibration Status</span>
                                        <strong>Legal Metrology Stamped</strong>
                                    </div>
                                    <div className="m-row">
                                        <span>Build Specification</span>
                                        <strong>Heavy Industrial Grade</strong>
                                    </div>
                                </div>
                            </div>

                            <div className="modal-footer-actions">
                                <Link href="/contact" className="btn-primary-full">
                                    <span>Request Official Quotation</span>
                                    <ArrowRight size={16} />
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}