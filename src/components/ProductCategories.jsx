import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

import { productCategories } from "../data/productCategories";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProductCategories () {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardsRef = useRef([]);

  const PRODUCT_CATEGORIES = useMemo(() => {
    return productCategories.map((category, index) => ({
      id: category.slug,
      number: String(index + 1).padStart(2, "0"),
      title: category.title,
      tagline: category.tagline,
      description: category.description,
      image: category.image,
      href: `/products/${category.slug}`,
      brands: category.brands,
    }));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current.children,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="premium-categories-light">
      <div className="corner-glow glow-top-right" />
      <div className="corner-glow glow-bottom-left" />
      <div className="light-grid-overlay" />

      <div className="container">
        {/* ================= HEADER ================= */}
        <div ref={headerRef} className="category-header">
          <div className="header-left">
            <div className="category-badge">
              <span className="badge-dot" />
              <span>Core Catalogue</span>
            </div>
            <h2 className="main-title">
              Engineered for precision. <br />
              <span>Built for every industry.</span>
            </h2>
          </div>

          <div className="header-right">
            <p className="description">
              Discover our complete range of digital weighing solutions designed for retail counters, warehouses, factories, supermarkets, and heavy industrial environments.
            </p>
            <Link href="/products" className="view-all-button">
              <span>Explore All Products</span>
              <div className="btn-icon-wrap">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </Link>
          </div>
        </div>

        {/* ================= MAAKRUPA-INSPIRED GRID (WHITE THEME) ================= */}
        <div className="categories-grid">
          {PRODUCT_CATEGORIES.map((category, index) => (
            <div
              key={category.id}
              // href={category.href}
              ref={(el) => (cardsRef.current[index] = el)}
              className="category-item-card"
            >
              {/* Background Image & Effects */}
              <div className="card-bg-wrap">
                <img
                  src={category.image}
                  alt={category.title}
                  className="card-bg-image"
                  loading="lazy"
                />
                <div className="card-light-overlay" />
              </div>

              {/* Top Bar */}
              <div className="card-top-bar">
                <span className="card-number">{category.number}</span>
                <span className="card-tagline">{category.tagline}</span>
              </div>

              {/* Body Content */}
              <div className="card-content-wrap">
                <h3 className="card-title">{category.title}</h3>
                <p className="card-desc">{category.description}</p>

                {/* Brand Badges / Pills */}
                <div className="brand-pills-row">
                  {category.brands.map((brand) => (
                    <span key={brand} className="brand-chip">
                      {brand.replace(/-/g, " ")}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              {/* <div className="card-footer-row">
                <span className="action-label">Explore Category</span>
                <div className="action-arrow-circle">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div> */}

              <div className="card-hover-border-glow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}