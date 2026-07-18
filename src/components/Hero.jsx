import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import plathformscale from '../../public/images/plathform-scale.webp'
import cashcounter from '../../public/images/cash-counter.webp'
import tableTop from '../../public/images/table-top-retail-scale.webp'

export default function Hero () {
    const hero = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Set initial state
            gsap.set(['.hero-badge', '.hero-title', '.hero-description', '.hero-buttons a', '.hero-stat', '.floating-card'], {
                opacity: 0
            })

            const tl = gsap.timeline({
                defaults: {
                    ease: 'power4.out'
                }
            })

            tl.fromTo(
                '.hero-badge',
                {
                    y: 40,
                    opacity: 0,
                    filter: 'blur(10px)'
                },
                {
                    y: 0,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 1
                }
            )

                .fromTo(
                    '.hero-title',
                    {
                        y: 90,
                        opacity: 0,
                        filter: 'blur(18px)'
                    },
                    {
                        y: 0,
                        opacity: 1,
                        filter: 'blur(0px)',
                        duration: 1.6
                    },
                    '-=0.4'
                )

                .fromTo(
                    '.hero-description',
                    {
                        y: 40,
                        opacity: 0,
                        filter: 'blur(8px)'
                    },
                    {
                        y: 0,
                        opacity: 1,
                        filter: 'blur(0px)',
                        duration: 1.2
                    },
                    '-=1'
                )

                .fromTo(
                    '.hero-buttons a',
                    {
                        y: 25,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.18
                    },
                    '-=0.8'
                )

                .fromTo(
                    '.hero-stat',
                    {
                        y: 25,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.15
                    },
                    '-=0.5'
                )

                .fromTo(
                    '.floating-card',
                    {
                        opacity: 0,
                        y: 70,
                        scale: 0.9,
                        rotate: 4
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        rotate: 0,
                        duration: 1.3,
                        stagger: 0.18,
                        ease: 'back.out(1.4)'
                    },
                    '-=1'
                )

            // Floating animations
            gsap.to('.card-one', {
                y: '-=18',
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            })

            gsap.to('.card-two', {
                y: '+=18',
                duration: 3.5,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            })

            gsap.to('.card-three', {
                y: '-=14',
                duration: 2.8,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            })
        }, hero)

        return () => ctx.revert()
    }, [])
    return (
        <section className='hero-section' ref={hero}>
            <div className='container'>
                <div className='hero-left'>
                    <div className='hero-badge'>Trusted Since 1995</div>

                    <h1 className='hero-title'>
                        Premium <span>Weighing Scale</span>
                        <br />
                        Solutions
                    </h1>

                    <p className='hero-description'>
                        Sales & Service of Digital Scales, Platform Scales, Jewellery Scales, Hanging Scales, Cash Counting Machines and Sealing
                        Machines.
                    </p>

                    <div className='hero-buttons'>
                        <Link href='/products' className='primary-btn'>
                            Explore Products
                        </Link>

                        <a href='tel:+917013820520' className='secondary-btn'>
                            Call Now
                        </a>
                    </div>

                    <div className='hero-stats'>
                        <div className='hero-stat'>
                            <h3>25+</h3>

                            <p>Years Experience</p>
                        </div>

                        <div className='hero-stat'>
                            <h3>1000+</h3>

                            <p>Happy Customers</p>
                        </div>

                        <div className='hero-stat'>
                            <h3>Sales & Service</h3>

                            <p>Complete Solutions</p>
                        </div>
                    </div>
                </div>

                <div className='hero-right'>
                    <div className='floating-card card-one'>
                        <Image src={plathformscale} width={240} height={240} alt='' />

                        <h4>Platform Scale</h4>
                    </div>

                    <div className='floating-card card-two'>
                        <Image src={tableTop} width={180} height={180} alt='' />

                        <h4>Digital Scale</h4>
                    </div>

                    <div className='floating-card card-three'>
                        <Image src={cashcounter} width={210} height={210} alt='' />

                        <h4>Cash Counter</h4>
                    </div>
                </div>
            </div>
        </section>
    )
}
