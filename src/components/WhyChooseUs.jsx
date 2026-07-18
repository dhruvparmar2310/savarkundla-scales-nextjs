import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    BadgeCheck,
    Wrench,
    ShieldCheck,
    Headset,
    Check,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const features = [
    {
        icon: BadgeCheck,
        title: "Premium Quality Products",
        text: "Original weighing solutions from trusted manufacturers."
    },
    {
        icon: ShieldCheck,
        title: "Certified & Genuine Brands",
        text: "Reliable products backed by manufacturer warranty."
    },
    {
        icon: Wrench,
        title: "Installation & Calibration",
        text: "Professional setup and calibration for maximum accuracy."
    },
    {
        icon: Headset,
        title: "Reliable After-Sales Support",
        text: "Quick service, maintenance and technical assistance."
    }
];

const stats = [
    {
        value: "25+",
        label: "Years Experience"
    },
    {
        value: "3500+",
        label: "Happy Customers"
    },
    {
        value: "40+",
        label: "Product Categories"
    }
];

export default function WhyChooseUs () {

    const section = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            const tl = gsap.timeline({

                scrollTrigger: {

                    trigger: section.current,

                    start: "top 70%",

                    once: true

                }

            });

            tl

                .from(".why-label", {

                    opacity: 0,

                    y: 30,

                    duration: .8

                })

                .from(".why-heading", {

                    opacity: 0,

                    y: 60,

                    filter: "blur(12px)",

                    duration: 1.2

                }, "-=.4")

                .from(".why-text", {

                    opacity: 0,

                    y: 30,

                    duration: .8

                }, "-=.8")

                .from(".why-image-wrap", {

                    opacity: 0,

                    scale: .9,

                    duration: 1.2,

                    ease: "power3.out"

                }, "-=.5")

                .from(".experience-card", {

                    y: 40,

                    opacity: 0,

                    duration: 1,

                    ease: "back.out(1.5)"

                }, "-=.8")

                .from(".feature-item", {

                    x: 50,

                    opacity: 0,

                    stagger: .15,

                    duration: .7

                }, "-=.6")

                .from(".stat-item", {

                    y: 30,

                    opacity: 0,

                    stagger: .15,

                    duration: .6

                }, "-=.5");

            gsap.to(".experience-card", {

                y: -10,

                repeat: -1,

                yoyo: true,

                duration: 2.8,

                ease: "sine.inOut"

            });

        }, section);

        return () => ctx.revert();

    }, []);

    return (

        <section className="why-section" ref={section}>

            <div className="container">

                <div className="why-top">

                    <span className="why-label">

                        Built on Precision

                    </span>

                    <h2 className="why-heading">

                        Delivering Trusted
                        Weighing Solutions
                        Since 1995

                    </h2>

                    <p className="why-text">

                        Savarkundla Scales has been helping businesses with reliable,
                        accurate and high-performance weighing solutions backed by
                        professional guidance, installation and dependable after-sales service.

                    </p>

                </div>

                <div className="why-main">

                    <div className="why-image-wrap">

                        <Image

                            src="/images/about/shop.webp"

                            alt="Savarkundla Scales"

                            fill

                            sizes="50vw"

                        />

                        <div className="experience-card">

                            <h3>

                                25+

                            </h3>

                            <p>

                                Years of Excellence

                            </p>

                        </div>

                    </div>

                    <div className="why-right">

                        <div className="feature-list">

                            {

                                features.map((item, index) => {

                                    const Icon = item.icon;

                                    return (

                                        <div
                                            className="feature-item"
                                            key={index}
                                        >

                                            <div className="feature-icon">

                                                <Icon
                                                    size={22}
                                                />

                                            </div>

                                            <div className="feature-content">

                                                <h4>

                                                    {item.title}

                                                </h4>

                                                <p>

                                                    {item.text}

                                                </p>

                                            </div>

                                            <Check
                                                size={18}
                                                className="feature-check"
                                            />

                                        </div>

                                    )

                                })

                            }

                        </div>

                        <div className="stats-row">

                            {

                                stats.map((item, index) => (

                                    <div
                                        className="stat-item"
                                        key={index}
                                    >

                                        <h3>

                                            {item.value}

                                        </h3>

                                        <p>

                                            {item.label}

                                        </p>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}