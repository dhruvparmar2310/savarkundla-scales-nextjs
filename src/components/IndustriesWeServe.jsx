import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Store,
    Factory,
    Warehouse,
    Gem,
    FlaskConical,
    Truck,
    Wheat,
    UtensilsCrossed
} from "lucide-react";
import plathformScale from '../../public/images/plathform-scale.png'

gsap.registerPlugin(ScrollTrigger);

const industries = [
    {
        title: "Retail Stores",
        icon: Store
    },
    {
        title: "Manufacturing",
        icon: Factory
    },
    {
        title: "Warehouses",
        icon: Warehouse
    },
    {
        title: "Jewellery",
        icon: Gem
    },
    {
        title: "Laboratories",
        icon: FlaskConical
    },
    {
        title: "Logistics",
        icon: Truck
    },
    {
        title: "Agriculture",
        icon: Wheat
    },
    {
        title: "Food Processing",
        icon: UtensilsCrossed
    }
];

export default function IndustriesWeServe () {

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
                .from(".industry-badge", {
                    opacity: 0,
                    y: 30,
                    duration: .7
                })

                .from(".industry-title", {
                    opacity: 0,
                    y: 60,
                    filter: "blur(10px)",
                    duration: 1
                }, "-=.4")

                .from(".industry-description", {
                    opacity: 0,
                    y: 30,
                    duration: .8
                }, "-=.6")

                .from(".industry-center", {
                    opacity: 0,
                    scale: .85,
                    duration: 1.2,
                    ease: "power3.out"
                }, "-=.4")

                .from(".industry-pill", {
                    opacity: 0,
                    scale: .7,
                    y: 20,
                    stagger: .08,
                    duration: .7,
                    ease: "back.out(1.7)"
                }, "-=.8");

            gsap.to(".industry-image", {
                y: -12,
                duration: 3,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

        }, section);

        return () => ctx.revert();

    }, []);

    return (

        <section className="industries-section" ref={section}>

            <div className="container">

                <div className="industry-header">

                    <span className="industry-badge">
                        Industries We Serve
                    </span>

                    <h2 className="industry-title">
                        Precision Solutions For Every Industry
                    </h2>

                    <p className="industry-description">
                        From retail businesses to industrial manufacturing,
                        we provide reliable weighing solutions designed for
                        accuracy, efficiency and long-term performance.
                    </p>

                </div>

                <div className="industry-layout">

                    <div className="industry-column">

                        {industries.slice(0, 4).map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <div className="industry-pill" key={index}>

                                    <div className="industry-icon">
                                        <Icon size={20} />
                                    </div>

                                    <span>{item.title}</span>

                                </div>

                            );

                        })}

                    </div>

                    <div className="industry-center">

                        <div className="industry-glow"></div>

                        <div className="industry-image">

                            <Image
                                src={plathformScale}
                                alt="Platform Scale"
                                width={420}
                                height={420}
                                priority
                            />

                        </div>

                    </div>

                    <div className="industry-column">

                        {industries.slice(4).map((item, index) => {

                            const Icon = item.icon;

                            return (

                                <div className="industry-pill" key={index}>

                                    <div className="industry-icon">
                                        <Icon size={20} />
                                    </div>

                                    <span>{item.title}</span>

                                </div>

                            );

                        })}

                    </div>

                </div>

            </div>

        </section>

    );

}