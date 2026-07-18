import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import sathiyamLogo from '../../public/images/main-logo.webp'
import phoenixLogo from '../../public/images/phoenix-logo.jpeg'

gsap.registerPlugin(ScrollTrigger)

const brands = [
    {
        name: 'Satyam',
        logo: '/images/main-logo.webp'
    },
    {
        name: 'Phoenix',
        logo: phoenixLogo
    }
    // {
    //     name: "CAS",
    //     logo: "/images/brands/cas.png",
    // },
    // {
    //     name: "Essae",
    //     logo: "/images/brands/essae.png",
    // },
    // {
    //     name: "Atom",
    //     logo: "/images/brands/atom.png",
    // },
    // {
    //     name: "Citizen",
    //     logo: "/images/brands/citizen.png",
    // },
]

export default function TrustedBrands () {
    const section = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap
                .timeline({
                    scrollTrigger: {
                        trigger: section.current,
                        start: 'top 75%',
                        once: true
                    }
                })

                .from('.brands-badge', {
                    opacity: 0,
                    y: 30,
                    duration: 0.8
                })

                .from(
                    '.brands-title',
                    {
                        opacity: 0,
                        y: 45,
                        duration: 1
                    },
                    '-=.4'
                )

                .from(
                    '.brands-description',
                    {
                        opacity: 0,
                        y: 35,
                        duration: 0.8
                    },
                    '-=.5'
                )

                .from(
                    ".brand-logo",
                    {
                        opacity: 0,
                        y: 40,
                        scale: 0.9,
                        stagger: 0.15,
                        duration: 0.8,
                        ease: "power3.out"
                    },
                    "-=.4"
                )

                .from(
                    ".brand-card h4",
                    {
                        opacity: 0,
                        y: 20,
                        stagger: 0.15,
                        duration: 0.6
                    },
                    "-=.6"
                )

                .from(
                    '.brand-features li',
                    {
                        opacity: 0,
                        x: -20,
                        stagger: 0.15,
                        duration: 0.5
                    },
                    '-=.3'
                )
        }, section)

        return () => ctx.revert()
    }, [])

    return (
        <section className='trusted-brands-section' ref={section}>
            <div className='container'>
                <span className='brands-badge'>Trusted Brands</span>

                <h2 className='brands-title'>
                    Authorized Dealer of Leading
                    <span> Weighing Scale Brands</span>
                </h2>

                <p className='brands-description'>
                    We supply genuine weighing scales, platform scales, digital scales and industrial equipment from trusted manufacturers with
                    complete installation and after-sales support.
                </p>

                <div className='brands-grid'>
                    {brands.map((brand, index) => (
                        <div className='brand-card' key={index}>
                            <div className='brand-logo'>
                                <Image src={brand.logo} alt={brand.name} width={120} height={120} className='brand-image' />
                            </div>

                            <h4>{brand.name}</h4>
                        </div>
                    ))}
                </div>

                <ul className='brand-features'>
                    <li>✓ Genuine Products</li>

                    <li>✓ Warranty Support</li>

                    <li>✓ Sales & Installation</li>

                    <li>✓ Service & Repair</li>
                </ul>
            </div>
        </section>
    )
}
