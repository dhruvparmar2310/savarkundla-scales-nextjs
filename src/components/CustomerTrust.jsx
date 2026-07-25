import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import {
  ArrowUpRight,
  Quote,
  Star,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

import reviewsData from '../data/reviews.json';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function RatingStars({ rating = 5 }) {
  return (
    <div className="review-stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          fill={star <= Math.round(rating) ? 'currentColor' : 'none'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function getInitials(name = '') {
  return name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

function ReviewCard({ review }) {
  return (
    <article className="review-card">
      <div className="review-card-header">
        <div className="author-wrapper">
          <span className="author-avatar">{getInitials(review.author)}</span>
          <div className="author-meta">
            <strong>{review.author}</strong>
            <span className="verified-tag">
              <CheckCircle2 size={11} /> Verified Customer
            </span>
          </div>
        </div>

        <RatingStars rating={review.rating} />
      </div>

      <p className="review-text" title={review.text}>
        “{review.text}”
      </p>

      <div className="review-card-footer">
        <Quote size={20} className="quote-icon" />
        <span className="source-label">Google Review</span>
      </div>
    </article>
  );
}

export default function CustomerTrust() {
  const sectionRef = useRef(null);
  const { business, reviews } = reviewsData;

  const firstRowReviews = reviews.filter((_, index) => index % 2 === 0);
  const secondRowReviews = reviews.filter((_, index) => index % 2 !== 0);

  const firstRow = [...firstRowReviews, ...firstRowReviews];
  const secondRow = [...secondRowReviews, ...secondRowReviews];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      timeline
        .fromTo(
          '.trust-eyebrow',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 }
        )
        .fromTo(
          '.trust-heading',
          { y: 35, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          '-=0.35'
        )
        .fromTo(
          '.trust-summary',
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.7 },
          '-=0.4'
        )
        .fromTo(
          '.review-marquee',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.25'
        )
        .fromTo(
          '.trust-footer',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.35'
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="customer-trust-light">
      {/* Dynamic Ambient Background Glows */}
      <div className="trust-glow trust-glow-top" />
      <div className="trust-glow trust-glow-bottom" />
      <div className="trust-grid-overlay" />

      <div className="container">
        {/* Header Section */}
        <div className="trust-header">
          <div className="trust-heading-wrapper">
            <div className="trust-eyebrow">
              <span className="trust-dot" />
              <span>Customer Trust & Recognition</span>
            </div>

            <h2 className="trust-heading">
              Trusted by professionals <span>who demand precision.</span>
            </h2>
          </div>

          {/* Premium Floating Score Card */}
          <div className="trust-summary">
            <div className="trust-rating">
              <div className="score-badge">
                <strong>{Number(business.rating).toFixed(1)}</strong>
                <Sparkles size={14} className="sparkle-icon" />
              </div>

              <div>
                <RatingStars rating={business.rating} />
                <span>Google Satisfaction Score</span>
              </div>
            </div>

            <div className="trust-divider" />

            <div className="trust-count">
              <strong>{business.totalReviews}+</strong>
              <span>Verified Customer Reviews</span>
            </div>
          </div>
        </div>

        {/* Marquee Reviews Stream */}
        <div className="review-marquee">
          {firstRow.length > 0 && (
            <div className="marquee-row marquee-left">
              <div className="marquee-track">
                {firstRow.map((review, index) => (
                  <ReviewCard
                    key={`first-${review.id}-${index}`}
                    review={review}
                  />
                ))}
              </div>
            </div>
          )}

          {secondRow.length > 0 && (
            <div className="marquee-row marquee-right">
              <div className="marquee-track">
                {secondRow.map((review, index) => (
                  <ReviewCard
                    key={`second-${review.id}-${index}`}
                    review={review}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Section */}
        <div className="trust-footer">
          <p>
            Authentic feedback from businesses and clients served by Savarkundla Scales.
          </p>

          <Link
            href={business.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="google-reviews-link"
          >
            <span>Explore all Google Reviews</span>
            <span className="google-link-icon">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}