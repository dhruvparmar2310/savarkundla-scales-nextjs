import { useEffect, useRef, useState } from 'react';
import Head from 'next/head';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const WEBSITE_URL = "https://savarkundla-scales.vercel.app";
const CONTACT_INFO = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
        ),
        title: 'Call Us',
        details: '+91 93910 23647',
        subtext: 'Mon - Sat, 9:30 AM to 8:30 PM',
        action: 'tel:+919391023647',
        actionText: 'Call Now',
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        ),
        title: 'Visit Store',
        details: 'Siddiamber Bazar, Hyderabad',
        subtext: 'Opp. Government Boys High School',
        action: 'https://maps.google.com/maps?vet=10CAAQoqAOahcKEwjA3uP7o-2VAxUAAAAAHQAAAAAQCQ..i&rlz=1C5XQIR_enIN1198IN1198&pvq=CgwvZy8xcTVibGZjNXoiGAoSc2F2YXJrdW5kbGEgc2NhbGVzEAIYAw&lqi=ChxzYXZhcmt1bmRsYSBzY2FsZXMgaHlkZXJhYmFkSL7ZmqmVloCACFooEAAQARgAGAEYAiIcc2F2YXJrdW5kbGEgc2NhbGVzIGh5ZGVyYWJhZJIBFmVsZWN0cm9uaWNzX3dob2xlc2FsZXI&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3bcb978081555139:0xacb27a3ca2edb625',
        actionText: 'Get Directions',
    },
    // {
    //     icon: (
    //         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    //             <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    //             <polyline points="22,6 12,13 2,6" />
    //         </svg>
    //     ),
    //     title: 'Email Us',
    //     details: 'sales@savarkundlascales.com',
    //     subtext: 'Online inquiry support',
    //     action: 'mailto:sales@savarkundlascales.com',
    //     actionText: 'Send Email',
    // },
];

export default function Contact () {
    const heroRef = useRef(null);
    const formRef = useRef(null);
    const cardsRef = useRef(null);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        productType: 'Retail Scales',
        message: '',
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero entrance
            gsap.fromTo(
                '.contact-hero-animate',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
            );

            // Cards entrance
            gsap.fromTo(
                '.info-card',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.15,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: cardsRef.current,
                        start: 'top 85%',
                    },
                }
            );

            // Form container reveal
            gsap.fromTo(
                '.contact-grid',
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: formRef.current,
                        start: 'top 80%',
                    },
                }
            );
        });

        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Format the message for WhatsApp
        const whatsappNumber = '919391023647';
        const textMessage =
            `*New Inquiry from Website*\n\n` +
            `*Name:* ${formData.name}\n` +
            `*Phone:* ${formData.phone}\n` +
            `*Email:* ${formData.email || 'N/A'}\n` +
            `*Category:* ${formData.productType}\n` +
            `*Message:* ${formData.message || 'No additional message provided'}`;

        const encodedMessage = encodeURIComponent(textMessage);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');

        setIsSubmitted(true);
    };

    return (
        <>
            <Head>
                <title>
                    Contact Savarkundla Scales | Weighing Scale Dealer in Hyderabad
                </title>

                <meta
                    name="description"
                    content="Contact Savarkundla Scales for digital weighing scales, industrial weighing machines, platform scales, tabletop scales, bench scales and commercial weighing solutions. Visit our showroom in Siddiamber Bazar, Hyderabad or request a quote via WhatsApp."
                />

                <meta
                    name="keywords"
                    content="
Contact Savarkundla Scales,
Savarkundla Scales Hyderabad,
Contact Number of Savarkundla Scales,
Weighing Scale Dealer Hyderabad,
Digital Weighing Scale Supplier,
Industrial Weighing Machine Dealer,
Commercial Weighing Scale Supplier,
Platform Weighing Scale Dealer,
Bench Weighing Scale,
Table Top Weighing Scale,
Electronic Weighing Scale,
Retail Weighing Scale,
Heavy Duty Platform Scale,
Hanging Weighing Scale,
Adult Weighing Scale,
Phoenix Weighing Scale,
Sathyam Digital Scale,
Jackson Electronics,
Weighing Scale Shop Hyderabad,
Digital Weighing Machine Hyderabad,
Weighing Scale Dealer Near Me,
Weighing Scale Shop Near Me,
Industrial Weighing Scale Near Me,
Commercial Weighing Machine Near Me,
Platform Scale Near Me,
Digital Weighing Scale Near Me,
Electronic Weighing Machine Near Me,
Get Quote Weighing Scale,
Buy Weighing Scale Hyderabad
"
                />

                <meta name="author" content="Savarkundla Scales" />
                <meta name="robots" content="index,follow,max-image-preview:large" />

                <link rel="canonical" href={`${WEBSITE_URL}/contact`} />
                <link rel="icon" href="/favicon.ico" sizes="any" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_IN" />
                <meta
                    property="og:title"
                    content="Contact Savarkundla Scales | Hyderabad"
                />
                <meta
                    property="og:description"
                    content="Visit our Hyderabad showroom or contact us for industrial, commercial and retail weighing scales."
                />
                <meta
                    property="og:url"
                    content={`${WEBSITE_URL}/contact`}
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
                    content="Contact Savarkundla Scales"
                />
                <meta
                    name="twitter:description"
                    content="Get in touch with Hyderabad's trusted weighing scale dealer."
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
                                "@type": "ContactPage",
                                "@id": `${WEBSITE_URL}/contact`,
                                "url": `${WEBSITE_URL}/contact`,
                                "name": "Contact Savarkundla Scales",
                                "description": "Contact Savarkundla Scales for weighing scales, quotations and business inquiries."
                            },
                            {
                                "@context": "https://schema.org",
                                "@type": "LocalBusiness",
                                "@id": `${WEBSITE_URL}/#business`,
                                "name": "Savarkundla Scales",
                                "url": WEBSITE_URL,
                                "logo": `${WEBSITE_URL}/images/main-logo.png`,
                                "image": `${WEBSITE_URL}/images/shop/main-showroom.png`,
                                "telephone": "+91-9391023647",
                                "priceRange": "₹₹",

                                "address": {
                                    "@type": "PostalAddress",
                                    "streetAddress": "Opp. Government Boys High School, Siddiamber Bazar Main Road",
                                    "addressLocality": "Hyderabad",
                                    "addressRegion": "Telangana",
                                    "postalCode": "500012",
                                    "addressCountry": "IN"
                                },

                                "geo": {
                                    "@type": "GeoCoordinates",
                                    "latitude": "17.3736",
                                    "longitude": "78.4735"
                                },

                                "openingHoursSpecification": [
                                    {
                                        "@type": "OpeningHoursSpecification",
                                        "dayOfWeek": [
                                            "Monday",
                                            "Tuesday",
                                            "Wednesday",
                                            "Thursday",
                                            "Friday",
                                            "Saturday"
                                        ],
                                        "opens": "10:00",
                                        "closes": "20:30"
                                    }
                                ],

                                "contactPoint": {
                                    "@type": "ContactPoint",
                                    "telephone": "+91-9391023647",
                                    "contactType": "sales",
                                    "areaServed": "IN",
                                    "availableLanguage": [
                                        "English",
                                        "Hindi",
                                        "Telugu"
                                    ]
                                },

                                "sameAs": [
                                    "https://www.justdial.com/Hyderabad/Savarkundla-Scales-Siddiamber-Bazar-Main-Road-Siddiamber-Bazar/040PXX40-XX40-091105150231-M9D3_BZDET",
                                    "https://www.indiamart.com/savarkundlascale/profile.html"
                                ]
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
                                        "name": "Contact",
                                        "item": `${WEBSITE_URL}/contact`
                                    }
                                ]
                            }
                        ])
                    }}
                />
            </Head>

            <main className="contact-page">
                {/* ---------- HERO SECTION ---------- */}
                <section ref={heroRef} className="contact-hero">
                    <div className="container">
                        <div className="contact-hero-content">
                            <span className="badge contact-hero-animate">Get In Touch</span>
                            <h1 className="contact-hero-title contact-hero-animate">
                                Let&apos;s Discuss Your <br />
                                <strong>Weighing Requirements</strong>
                            </h1>
                            <p className="contact-hero-subtitle contact-hero-animate">
                                Have questions about our products or need a quotation? Visit our store or leave us a message below.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ---------- INFO CARDS ---------- */}
                <section ref={cardsRef} className="info-cards-section">
                    <div className="container">
                        <div className="info-cards-grid">
                            {CONTACT_INFO.map((item, idx) => (
                                <div key={idx} className="info-card">
                                    <div className="info-icon">{item.icon}</div>
                                    <h3 className="info-title">{item.title}</h3>
                                    <p className="info-details">{item.details}</p>
                                    <p className="info-subtext">{item.subtext}</p>
                                    <a
                                        href={item.action}
                                        target={item.action.startsWith('http') ? '_blank' : '_self'}
                                        rel="noopener noreferrer"
                                        className="info-action-btn"
                                    >
                                        <span>{item.actionText}</span>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ---------- FORM & MAP SECTION ---------- */}
                <section ref={formRef} className="form-map-section">
                    <div className="container">
                        <div className="contact-grid">
                            {/* Contact Form */}
                            <div className="form-wrapper">
                                <span className="section-label">SEND A MESSAGE</span>
                                <h2 className="section-title">Request a Quote</h2>

                                {isSubmitted ? (
                                    <div className="success-banner">
                                        <div className="success-icon">✓</div>
                                        <h3>Redirecting to WhatsApp!</h3>
                                        <p>Your inquiry details have been loaded into WhatsApp. If it didn&apos;t open automatically, click below.</p>
                                        <button onClick={() => setIsSubmitted(false)} className="reset-btn">
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="contact-form">
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label htmlFor="name">Your Name *</label>
                                                <input
                                                    type="text"
                                                    id="name"
                                                    name="name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="e.g. Rahul Sharma"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="phone">Phone Number *</label>
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    required
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+91 98765 43210"
                                                />
                                            </div>
                                        </div>

                                        <div className="form-row">
                                            <div className="form-group">
                                                <label htmlFor="email">Email Address</label>
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="name@example.com"
                                                />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="productType">Requirement Category</label>
                                                <select
                                                    id="productType"
                                                    name="productType"
                                                    value={formData.productType}
                                                    onChange={handleChange}
                                                >
                                                    <option value="Retail Scales">Retail Scales</option>
                                                    <option value="Industrial Platform Scales">Industrial Platform Scales</option>
                                                    <option value="Precision Laboratory Balances">Precision Balances</option>
                                                    <option value="Heavy Load Scales">Heavy Load Scales</option>
                                                    <option value="Custom Solutions">Other / Custom Requirement</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="message">Message / Specifications</label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                rows="4"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Tell us about your required scale capacity, accuracy, or features..."
                                            ></textarea>
                                        </div>

                                        <button type="submit" className="submit-btn">
                                            <span>Send via WhatsApp</span>
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="22" y1="2" x2="11" y2="13"></line>
                                                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                            </svg>
                                        </button>
                                    </form>
                                )}
                            </div>

                            {/* Map Container */}
                            <div className="map-wrapper">
                                <div className="map-card">
                                    <iframe
                                        title="Savarkundla Scales Location"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5452291079555!2d78.4735!3d17.3736!2m3!1f0!0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb978081555139%3A0xacb27a3ca2edb625!2sSiddiamber%20Bazar%2C%20Hyderabad!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen=""
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    ></iframe>
                                    <div className="map-overlay-badge">
                                        <strong>Store Location</strong>
                                        <span>Siddiamber Bazar, Hyderabad</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}