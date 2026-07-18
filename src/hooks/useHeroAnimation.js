import { useLayoutEffect, useRef } from "react";
import gsap from "@/utils/gsap";

export default function useHeroAnimation() {

    const heroRef = useRef(null);

    useLayoutEffect(() => {

        const ctx = gsap.context(() => {

            const tl = gsap.timeline();

            tl.fromTo(
                ".hero-badge",
                {
                    opacity: 0,
                    y: 40,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: .6,
                }
            )

            .fromTo(
                ".hero-content h1",
                {
                    opacity: 0,
                    y: 50,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: .8,
                },
                "-=.3"
            )

            .fromTo(
                ".hero-content p",
                {
                    opacity: 0,
                    y: 40,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: .6,
                },
                "-=.4"
            )

            .fromTo(
                ".hero-buttons",
                {
                    opacity: 0,
                    y: 30,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: .5,
                },
                "-=.4"
            )

            .fromTo(
                ".hero-features div",
                {
                    opacity: 0,
                    y: 20,
                },
                {
                    opacity: 1,
                    y: 0,
                    stagger: .15,
                    duration: .4,
                },
                "-=.2"
            )

            .fromTo(
                ".hero-image",
                {
                    opacity: 0,
                    x: 80,
                },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                },
                "-=.8"
            );

        }, heroRef);

        return () => ctx.revert();

    }, []);

    return heroRef;
}