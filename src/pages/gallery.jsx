import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Layers, ZoomIn, X, Tag, Store } from 'lucide-react';
import { brands } from '../data/brands';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const WEBSITE_URL = "https://savarkundla-scales.vercel.app";
// Define your physical shop/showroom photos here
const SHOP_GALLERY_ITEMS = [
    {
        id: 'shop-1',
        brandSlug: 'our-shop',
        brandName: 'Showroom & Store',
        title: 'Main Showroom Display Counter',
        category: 'Showroom',
        image: '/images/shop/main-showroom.png', // Update with your actual image path
        aspect: 'tall',
        caption: 'Inside our primary retail showroom showcasing digital platform and bench scales.'
    },
    {
        id: 'shop-2',
        brandSlug: 'our-shop',
        brandName: 'Showroom & Store',
        title: 'Live Scale Demonstration Area',
        category: 'Installations',
        image: '/images/shop/inner-1.webp', // Update with your actual image path
        aspect: 'wide',
        caption: 'Customer testing zone featuring high-precision legal metrology verified instruments.'
    },
    {
        id: 'shop-2',
        brandSlug: 'our-shop',
        brandName: 'Showroom & Store',
        title: 'Live Scale Demonstration Area',
        category: 'Installations',
        image: '/images/shop/inner-2.webp', // Update with your actual image path
        aspect: 'wide',
        caption: 'Customer testing zone featuring high-precision legal metrology verified instruments.'
    },
    {
        id: 'shop-2',
        brandSlug: 'our-shop',
        brandName: 'Showroom & Store',
        title: 'Live Scale Demonstration Area',
        category: 'Installations',
        image: '/images/shop/inner-3.webp', // Update with your actual image path
        aspect: 'wide',
        caption: 'Customer testing zone featuring high-precision legal metrology verified instruments.'
    }
];

export default function GalleryPage () {
    const heroRef = useRef(null);
    const filterRef = useRef(null);
    const gridRef = useRef(null);

    const [activeBrandSlug, setActiveBrandSlug] = useState('all');
    const [selectedItem, setSelectedItem] = useState(null);

    // Combine brand items and custom shop items into one unified dataset
    const brandGalleryItems = brands.flatMap((brand) =>
        brand.products.map((prod, idx) => ({
            id: `${brand.slug}-${idx}`,
            brandSlug: brand.slug,
            brandName: brand.name,
            title: prod.name,
            category: brand.categories[0] || 'Industrial Scale',
            image: prod.image,
            aspect: idx % 3 === 0 ? 'tall' : idx % 2 === 0 ? 'wide' : 'square',
            caption: `${prod.name} manufactured under strict quality standards by ${brand.name}. Built for high accuracy and heavy-duty deployment.`
        }))
    );

    const allGalleryItems = [...SHOP_GALLERY_ITEMS, ...brandGalleryItems];

    const filteredItems = activeBrandSlug === 'all'
        ? allGalleryItems
        : allGalleryItems.filter(item => item.brandSlug === activeBrandSlug);

    // Entrance animations
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.gallery-hero-animate',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' }
            );

            gsap.fromTo(
                '.brand-filter-bar',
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

    // Re-animate items on filter change
    useEffect(() => {
        if (!gridRef.current) return;
        const items = gridRef.current.querySelectorAll('.gallery-card');
        if (items.length > 0) {
            gsap.fromTo(
                items,
                { y: 30, opacity: 0, scale: 0.96 },
                { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' }
            );
        }
    }, [activeBrandSlug]);

    return (
        <>
            <Head>
                <title>
                    Gallery | Showroom, Weighing Scales & Store Photos | Savarkundla Scales Hyderabad
                </title>

                <meta
                    name="description"
                    content="Explore the Savarkundla Scales gallery featuring our Hyderabad showroom, digital weighing scales, platform scales, bench scales, tabletop scales, hanging scales, industrial weighing machines and trusted brands including Phoenix, Sathyam and Jackson."
                />

                <meta
                    name="keywords"
                    content="
Digital Weighing Scales,
Platform, Bench, Hanging & Table Top Scales,
Phoenix, Sathyam Digital Scale, Jackson Electronics,
Savarkundla Scales,
Savarkundla Scales Gallery,
Savarkundla Scales Hyderabad,
Weighing Scale Gallery,
Digital Weighing Scale Images,
Platform Scale Photos,
Industrial Weighing Machine Gallery,
Electronic Weighing Scale Images,
Bench Scale Gallery,
Table Top Scale Images,
Hanging Scale Photos,
Adult Weighing Scale Images,
Commercial Weighing Scale Gallery,
Retail Weighing Scale,
Phoenix Weighing Scale,
Sathyam Digital Scale,
Jackson Electronics,
Weighing Scale Showroom Hyderabad,
Weighing Machine Shop Hyderabad,
Weighing Scale Store,
Weighing Scale Dealer Hyderabad,
Industrial Scale Display,
Digital Weighing Scale Near Me,
Weighing Scale Shop Near Me,
Industrial Weighing Scale Near Me,
Commercial Weighing Machine Near Me,
Platform Scale Near Me,
Best Weighing Scale Dealer
"
                />

                <meta name="author" content="Savarkundla Scales" />
                <meta name="robots" content="index,follow,max-image-preview:large" />

                <link rel="canonical" href={`${WEBSITE_URL}/gallery`} />
                <link rel="icon" href="/favicon.ico" sizes="any" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_IN" />
                <meta
                    property="og:title"
                    content="Gallery | Savarkundla Scales Hyderabad"
                />
                <meta
                    property="og:description"
                    content="Browse our showroom, product displays and premium weighing scale collection from trusted brands."
                />
                <meta
                    property="og:url"
                    content={`${WEBSITE_URL}/gallery`}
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
                    content="Gallery | Savarkundla Scales"
                />
                <meta
                    name="twitter:description"
                    content="Explore our weighing scale showroom and product gallery."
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
                                "@id": `${WEBSITE_URL}/gallery`,
                                "url": `${WEBSITE_URL}/gallery`,
                                "name": "Gallery",
                                "description": "Gallery showcasing our showroom, digital weighing scales and industrial weighing machines."
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "ImageGallery",
                                "name": "Savarkundla Scales Gallery",
                                "description": "Gallery featuring our Hyderabad showroom, weighing scales, installations and trusted brands."
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "ImageObject",
                                "contentUrl": `${WEBSITE_URL}/images/shop/main-showroom.png`,
                                "name": "Savarkundla Scales Showroom",
                                "description": "Main showroom displaying industrial, commercial and retail weighing scales."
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
                                        "name": "Gallery",
                                        "item": `${WEBSITE_URL}/gallery`
                                    }
                                ]
                            }
                        ])
                    }}
                />
            </Head>

            <main className="modern-gallery-page">
                {/* ---------- HERO SECTION ---------- */}
                <section ref={heroRef} className="gallery-hero-section">
                    <div className="hero-glow" />
                    <div className="container hero-container">
                        <div className="badge gallery-hero-animate">
                            <Layers size={14} />
                            <span>Visual Archive & Storefront</span>
                        </div>
                        <h1 className="hero-title gallery-hero-animate">
                            Precision Engineering & Showroom: <br />
                            <span className="text-gradient">Our Visual Gallery</span>
                        </h1>
                        <p className="hero-subtitle gallery-hero-animate">
                            Browse through real glimpses of our retail storefront, customer display center, and authorized manufacturer collections.
                        </p>
                    </div>
                </section>

                {/* ---------- FILTER TABS (Includes Shop & Brands) ---------- */}
                <section ref={filterRef} className="filter-nav-section">
                    <div className="container">
                        <div className="brand-filter-bar">
                            <button
                                className={`brand-filter-btn ${activeBrandSlug === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveBrandSlug('all')}
                            >
                                All Photos ({allGalleryItems.length})
                            </button>
                            <button
                                className={`brand-filter-btn ${activeBrandSlug === 'our-shop' ? 'active' : ''}`}
                                onClick={() => setActiveBrandSlug('our-shop')}
                            >
                                <Store size={14} style={{ display: 'inline', marginRight: '6px' }} />
                                Our Shop & Showroom
                            </button>
                            {brands.map((brand) => (
                                <button
                                    key={brand.slug}
                                    className={`brand-filter-btn ${activeBrandSlug === brand.slug ? 'active' : ''}`}
                                    onClick={() => setActiveBrandSlug(brand.slug)}
                                >
                                    {brand.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------- MASONRY GRID SECTION ---------- */}
                <section className="gallery-showcase-section">
                    <div className="container">
                        <div ref={gridRef} className="modern-masonry-grid">
                            {filteredItems.map((item) => (
                                <div
                                    key={item.id}
                                    className={`gallery-card aspect-${item.aspect}`}
                                    onClick={() => setSelectedItem(item)}
                                >
                                    <div className="gallery-card-inner">
                                        <div className="image-wrapper">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                width={500}
                                                height={400}
                                                className="grid-img"
                                                onError={(e) => {
                                                    e.currentTarget.style.display = 'none';
                                                }}
                                            />
                                            {/* <div className="image-fallback-pattern">
                                                <Tag size={28} />
                                                <span>{item.brandName}</span>
                                            </div> */}
                                        </div>

                                        <div className="gallery-card-overlay">
                                            <div className="overlay-meta">
                                                <span className="brand-pill">{item.brandName}</span>
                                                <span className="category-pill">{item.category}</span>
                                            </div>
                                            <h3 className="card-title">{item.title}</h3>
                                            <div className="zoom-action">
                                                <ZoomIn size={16} />
                                                <span>View Details</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------- LIGHTBOX MODAL ---------- */}
                {selectedItem && (
                    <div className="modern-lightbox-backdrop" onClick={() => setSelectedItem(null)}>
                        <div className="modern-lightbox-box" onClick={(e) => e.stopPropagation()}>
                            <button className="lightbox-close-btn" onClick={() => setSelectedItem(null)}>
                                <X size={18} />
                            </button>

                            <div className="lightbox-media-side">
                                <Image
                                    src={selectedItem.image}
                                    alt={selectedItem.title}
                                    width={700}
                                    height={550}
                                    className="lightbox-main-img"
                                    onError={(e) => {
                                        e.currentTarget.style.display = 'none';
                                    }}
                                />
                                <div className="lightbox-fallback-bg">
                                    <span>{selectedItem.brandName}</span>
                                </div>
                            </div>

                            <div className="lightbox-content-side">
                                <div className="lightbox-tags">
                                    <span className="l-brand">{selectedItem.brandName}</span>
                                    <span className="l-cat">{selectedItem.category}</span>
                                </div>
                                <h2>{selectedItem.title}</h2>
                                <p>{selectedItem.caption}</p>

                                <div className="lightbox-specs-box">
                                    <div className="spec-row">
                                        <span>Display Location</span>
                                        <strong>Main Business Center</strong>
                                    </div>
                                    <div className="spec-row">
                                        <span>Status</span>
                                        <strong>Available for Inspection</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </>
    );
}