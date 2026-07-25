import CustomerTrust from "@/components/CustomerTrust";
import FeaturedSolutions from "@/components/FeaturedSolutions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IndustriesWeServe from "@/components/IndustriesWeServe";
import ProductCategories from "@/components/ProductCategories";
import ServicesSupport from "@/components/ServicesSupport";
import TrustedBrands from "@/components/TrustedBrands";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
    return (
        <>
            {/* <Header /> */}

            <main className="home-page">

                <Hero />

                {/* Next sections will come here */}
<TrustedBrands />
<ProductCategories />
<WhyChooseUs />
<FeaturedSolutions />
<ServicesSupport />
<CustomerTrust />
                {/* About Preview */}
                {/* Product Categories */}
                {/* Why Choose Us */}
                {/* Brands */}
                {/* Testimonials */}
                {/* CTA */}
                {/* Footer */}
{/* <Footer /> */}
            </main>
        </>
    );
}