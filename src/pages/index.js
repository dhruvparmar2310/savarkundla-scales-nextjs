import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IndustriesWeServe from "@/components/IndustriesWeServe";
import ProductCategories from "@/components/ProductCategories";
import TrustedBrands from "@/components/TrustedBrands";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
    return (
        <>
            <Header />

            <main className="home-page">

                <Hero />

                {/* Next sections will come here */}
<TrustedBrands />
<ProductCategories />
<WhyChooseUs />
<IndustriesWeServe />
                {/* About Preview */}
                {/* Product Categories */}
                {/* Why Choose Us */}
                {/* Brands */}
                {/* Testimonials */}
                {/* CTA */}
                {/* Footer */}

            </main>
        </>
    );
}