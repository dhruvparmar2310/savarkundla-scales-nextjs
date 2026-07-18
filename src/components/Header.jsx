import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

export default function Header () {

    const [sticky, setSticky] = useState(false);

    const [mobile, setMobile] = useState(false);

    useEffect(() => {

        const scroll = () => {

            setSticky(window.scrollY > 30);

        }

        window.addEventListener("scroll", scroll);

        return () => window.removeEventListener("scroll", scroll);

    }, []);

    return (

        <>

            <header className={sticky ? "header sticky" : "header"}>

                <div className="container">

                    <Link href="/" className="logo">

                        Savarkundla Scales

                    </Link>

                    <nav className="desktop-menu">

                        <Link href="/">Home</Link>

                        <Link href="/about">About</Link>

                        <Link href="/products">Products</Link>

                        <Link href="/services">Services</Link>

                        <Link href="/gallery">Gallery</Link>

                        <Link href="/contact">Contact</Link>

                    </nav>

                    <div className="header-right">

                        <a
                            href="tel:+917013820520"
                            className="call-btn"
                        >

                            <Phone size={18} />

                            Call

                        </a>

                        <a
                            href="/contact"
                            className="quote-btn"
                        >

                            Get Quote

                        </a>

                    </div>

                    <button
                        className="mobile-icon"
                        onClick={() => setMobile(true)}
                    >

                        <Menu />

                    </button>

                </div>

            </header>

            <div className={mobile ? "mobile-menu active" : "mobile-menu"}>

                <button
                    className="close-btn"
                    onClick={() => setMobile(false)}
                >

                    <X />

                </button>

                <Link href="/">Home</Link>

                <Link href="/about">About</Link>

                <Link href="/products">Products</Link>

                <Link href="/services">Services</Link>

                <Link href="/gallery">Gallery</Link>

                <Link href="/contact">Contact</Link>

            </div>

        </>

    )

}