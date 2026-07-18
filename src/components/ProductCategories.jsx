import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { ArrowRight } from 'lucide-react'

import productCategories from '@/data/productCategories'

gsap.registerPlugin(ScrollTrigger)

export default function ProductCategories() {
  const section = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,

          start: 'top 70%',

          once: true
        }
      })

      tl.from('.pc-badge', {
        opacity: 0,

        y: 40,

        duration: 0.8
      })

        .from(
          '.pc-title',
          {
            opacity: 0,

            y: 60,

            filter: 'blur(12px)',

            duration: 1.2
          },
          '-=.4'
        )

        .from(
          '.pc-description',
          {
            opacity: 0,

            y: 30,

            duration: 0.9
          },
          '-=.7'
        )

        .from(
          '.category-card',
          {
            opacity: 0,

            y: 90,

            rotateX: 8,

            stagger: 0.12,

            duration: 1,

            ease: 'power4.out'
          },
          '-=.5'
        )
    }, section)

    return () => ctx.revert()
  }, [])

  return (
    <section className='product-category-section' ref={section}>
      <div className='container'>
        <div className='section-heading'>
          <span className='pc-badge'>Product Categories</span>

          <h2 className='pc-title'>Precision Solutions For Every Business</h2>

          <p className='pc-description'>
            Explore our complete range of premium weighing scales, industrial machines and business equipment designed for accuracy,
            durability and long-term performance.
          </p>
        </div>

        <div className='category-grid'>
          {productCategories.map((item) => (
            <Link href={item.link} key={item.id} className='category-card'>
              <div className='category-image'>
                <Image src={item.image} alt={item.title} fill sizes='(max-width:768px) 100vw, 33vw' />
              </div>

              <div className='category-content'>
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className='category-footer'>
                  <span>View Products</span>

                  <div className='arrow-circle'>
                    <ArrowRight size={18} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
