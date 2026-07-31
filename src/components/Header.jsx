import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

const NAV_LINKS = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
];

const PHONE = '+91 98765 43210';
const PHONE_HREF = 'tel:+919876543210';
const MAPS_URL =
    'https://maps.google.com/maps?vet=10CAAQoqAOahcKEwjA3uP7o-2VAxUAAAAAHQAAAAAQCQ..i&rlz=1C5XQIR_enIN1198IN1198&pvq=CgwvZy8xcTVibGZjNXoiGAoSc2F2YXJrdW5kbGEgc2NhbGVzEAIYAw&lqi=ChxzYXZhcmt1bmRsYSBzY2FsZXMgaHlkZXJhYmFkSL7ZmqmVloCACFooEAAQARgAGAEYAiIcc2F2YXJrdW5kbGEgc2NhbGVzIGh5ZGVyYWJhZJIBFmVsZWN0cm9uaWNzX3dob2xlc2FsZXI&fvr=1&cs=0&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3bcb978081555139:0xacb27a3ca2edb625';

export default function Header () {
    const router = useRouter();

    const headerRef = useRef(null);
    const topBarRef = useRef(null);
    const logoRef = useRef(null);
    const navRef = useRef(null);
    const ctaRef = useRef(null);
    const menuRef = useRef(null);
    const menuLinksRef = useRef([]);

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const isActive = useCallback(
        (href) => {
            if (href === '/') return router.pathname === '/';
            return router.pathname === href || router.pathname.startsWith(`${href}/`);
        },
        [router.pathname]
    );

    /* ---------- Entrance animation (runs once on mount) ---------- */
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo(
                topBarRef.current,
                { yPercent: -100, opacity: 0 },
                { yPercent: 0, opacity: 1, duration: 0.6 }
            )
                .fromTo(
                    logoRef.current,
                    { y: -24, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    '-=0.25'
                )
                .fromTo(
                    navRef.current.children,
                    { y: -18, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
                    '-=0.4'
                )
                .fromTo(
                    ctaRef.current,
                    { scale: 0.85, opacity: 0 },
                    { scale: 1, opacity: 1, duration: 0.5 },
                    '-=0.3'
                );
        }, headerRef);

        return () => ctx.revert();
    }, []);

    /* ---------- Scroll-driven header state ---------- */
    useEffect(() => {
        const st = ScrollTrigger.create({
            start: 'top -80',
            end: 99999,
            onUpdate: (self) => setIsScrolled(self.scroll() > 80),
        });

        return () => st.kill();
    }, []);

    /* ---------- Collapse the top info bar + glass header on scroll ---------- */
    useEffect(() => {
        if (!topBarRef.current || !headerRef.current) return;

        gsap.to(topBarRef.current, {
            height: isScrolled ? 0 : 'auto',
            opacity: isScrolled ? 0 : 1,
            duration: 0.45,
            ease: 'power2.inOut',
            overwrite: 'auto',
        });

        headerRef.current.classList.toggle('is-scrolled', isScrolled);
    }, [isScrolled]);

    /* ---------- Mobile menu open/close animation ---------- */
    useEffect(() => {
        if (!menuRef.current) return;

        const ctx = gsap.context(() => {
            if (isMenuOpen) {
                gsap.set(menuRef.current, { display: 'flex' });
                gsap.fromTo(
                    menuRef.current,
                    { clipPath: 'circle(0% at calc(100% - 40px) 40px)' },
                    {
                        clipPath: 'circle(150% at calc(100% - 40px) 40px)',
                        duration: 0.8,
                        ease: 'power4.inOut',
                    }
                );
                gsap.fromTo(
                    menuLinksRef.current,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.25, ease: 'power3.out' }
                );
                document.body.style.overflow = 'hidden';
            } else {
                gsap.to(menuRef.current, {
                    clipPath: 'circle(0% at calc(100% - 40px) 40px)',
                    duration: 0.55,
                    ease: 'power3.inOut',
                    onComplete: () => gsap.set(menuRef.current, { display: 'none' }),
                });
                document.body.style.overflow = '';
            }
        }, menuRef);

        return () => ctx.revert();
    }, [isMenuOpen]);

    /* ---------- Close mobile menu on route change ---------- */
    useEffect(() => {
        const closeMenu = () => setIsMenuOpen(false);
        router.events.on('routeChangeStart', closeMenu);
        return () => router.events.off('routeChangeStart', closeMenu);
    }, [router]);

    return (
        <header ref={headerRef} className="header">
            {/* Top utility bar */}
            <div ref={topBarRef} className="top-bar">
                <div className="container top-bar-inner">
                    <div className="trust-badge">
                        <span className="trust-dot"></span>
                        TRUSTED WEIGHING SCALE SPECIALISTS
                    </div>

                    <div className="top-bar-right">
                        <a href={PHONE_HREF} className="contact-link">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="contact-icon">
                                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8z" />
                            </svg>
                            <span>{PHONE}</span>
                        </a>
                        <span className="top-divider"></span>
                        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="contact-link">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="contact-icon">
                                <path d="M12 2C7.6 2 4 5.6 4 10c0 6 8 12 8 12s8-6 8-12c0-4.4-3.6-8-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                            </svg>
                            <span>Siddiamber Bazar, Hyderabad</span>
                        </a>
                    </div>
                </div>
            </div>

            {/* Main navigation */}
            <div className="main-header">
                <div className="container main-header-inner">

                    {/* LOGO STRUCTURE */}
                    <Link href="/" ref={logoRef} className="logo">
                        <span className="logo-title">
                            Savarkundla <strong>Scales</strong>
                        </span>
                        <span className="logo-slogan">
                            Precision Weighing Solutions
                        </span>
                    </Link>

                    <nav ref={navRef} className="nav">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`nav-link${isActive(link.href) ? ' active' : ''}`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="header-actions">
                        <Link href="/contact" ref={ctaRef} className="cta-button">
                            <span>Get a Quote</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                <path
                                    d="M5 12h14m0 0-6-6m6 6-6 6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </Link>

                        <button
                            type="button"
                            className={`menu-toggle${isMenuOpen ? ' active' : ''}`}
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            aria-label="Toggle menu"
                            aria-expanded={isMenuOpen}
                        >
                            <span className="menu-bar" />
                            <span className="menu-bar" />
                            <span className="menu-bar" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Fullscreen mobile menu */}
            <div ref={menuRef} className="mobile-menu">
                {/* Mobile Menu Top Bar matching main header layout for Logo & Close Button */}
                <div className="mobile-menu-header">
                    <Link href="/" className="logo mobile-logo" onClick={() => setIsMenuOpen(false)}>
                        <span className="logo-title">
                            Savarkundla <strong>Scales</strong>
                        </span>
                        <span className="logo-slogan">
                            Precision Weighing Solutions
                        </span>
                    </Link>
                    <button
                        type="button"
                        className={`menu-toggle${isMenuOpen ? ' active' : ''}`}
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu"
                        aria-expanded={isMenuOpen}
                    >
                        <span className="menu-bar" />
                        <span className="menu-bar" />
                        <span className="menu-bar" />
                    </button>
                </div>

                <nav className="mobile-nav">
                    {NAV_LINKS.map((link, i) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            ref={(el) => (menuLinksRef.current[i] = el)}
                            className={`mobile-nav-link${isActive(link.href) ? ' active' : ''}`}
                        >
                            <span className="mobile-nav-index">{`0${i + 1}`}</span>
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="mobile-menu-footer">
                    <a href={PHONE_HREF}>{PHONE}</a>
                    <p>Siddiamber Bazar Rd, opp. Government Boys High School, Hyderabad</p>
                </div>
            </div>
        </header>
    );
}