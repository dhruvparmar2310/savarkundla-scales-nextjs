import CustomerTrust from "@/components/CustomerTrust";
import Hero from "@/components/Hero";
import ProductCategories from "@/components/ProductCategories";
import ServicesSupport from "@/components/ServicesSupport";
import FeaturedSolutions from "@/components/FeaturedSolutions";
import TrustedBrands from "@/components/TrustedBrands";
import WhyChooseUs from "@/components/WhyChooseUs";
import Head from "next/head";

const WEBSITE_URL = "https://savarkundla-scales.vercel.app";
export default function Home() {
    return (
        <>
            <Head>
                {/* Basic SEO */}
                <title>
                    Savarkundla Scales | Digital Weighing Scale Dealer in Hyderabad
                </title>

                <meta
                    name="description"
                    content="Savarkundla Scales is a trusted supplier of digital weighing scales in Hyderabad. Buy platform scales, tabletop scales, bench scales, hanging scales, industrial weighing machines, retail weighing scales and electronic weighing solutions from leading brands like Phoenix, Sathyam and Jackson."
                />

                <meta
                    name="keywords"
                    content="
Digital weighing scale,
Weighing scale dealer Hyderabad,
Weighing machine shop Hyderabad,
Electronic weighing scale,
Industrial weighing scale,
Platform weighing scale,
Platform scale,
Heavy duty weighing scale,
Bench weighing scale,
Table top weighing scale,
Retail weighing scale,
Commercial weighing scale,
Digital weighing machine,
Hanging weighing scale,
Adult weighing scale,
Health weighing scale,
Warehouse weighing scale,
Best weighing scale dealer,
Weighing scale supplier,
Weighing machine supplier,
Digital scale shop,
Industrial weighing machine,
Electronic weighing machine,
Phoenix weighing scale,
Sathyam weighing scale,
Jackson weighing scale,
Digital weighing scale near me,
Weighing machine near me,
Weighing scale shop near me,
Industrial weighing scale near me,
Platform scale near me,
Commercial weighing scale near me,
Electronic weighing scale near me,
Best weighing scale near me,
Buy weighing scale Hyderabad,
Buy digital weighing machine,
Legal metrology approved weighing scale
"
                />

                <meta name="author" content="Savarkundla Scales" />
                <meta name="robots" content="index, follow, max-image-preview:large" />
                <link rel="icon" href="/favicon.ico" sizes="any" />

                <link
                    rel="canonical"
                    href={WEBSITE_URL}
                />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:locale" content="en_IN" />
                <meta
                    property="og:title"
                    content="Savarkundla Scales | Digital Weighing Scale Dealer in Hyderabad"
                />
                <meta
                    property="og:description"
                    content="Trusted supplier of industrial, commercial and retail weighing scales in Hyderabad. Platform scales, tabletop scales, hanging scales, bench scales and electronic weighing machines."
                />
                <meta
                    property="og:url"
                    content={WEBSITE_URL}
                />
                <meta
                    property="og:site_name"
                    content="Savarkundla Scales"
                />
                <meta
                    property="og:image"
                    content={`${WEBSITE_URL}/images/main-logo.png`}
                />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content="Savarkundla Scales | Digital Weighing Scale Dealer"
                />
                <meta
                    name="twitter:description"
                    content="Buy premium electronic weighing scales from trusted brands in Hyderabad."
                />
                <meta
                    name="twitter:image"
                    content={`${WEBSITE_URL}/images/main-logo.png`}
                />

                {/* JSON-LD */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify([
                            {
                                "@context": "https://schema.org",
                                "@type": "LocalBusiness",
                                "@id": `${WEBSITE_URL}/#business`,
                                name: "Savarkundla Scales",
                                image: `${WEBSITE_URL}/images/main-logo.png`,
                                url: WEBSITE_URL,
                                telephone: "+91-9391023647",
                                // email: "sales@savarkundlascales.com",
                                priceRange: "₹₹",
                                description:
                                    "Savarkundla Scales is a trusted dealer and supplier of digital weighing scales, industrial weighing machines, commercial weighing scales and electronic weighing solutions in Hyderabad.",

                                address: {
                                    "@type": "PostalAddress",
                                    streetAddress:
                                        "Siddiamber Bazar Main Road",
                                    addressLocality: "Hyderabad",
                                    addressRegion: "Telangana",
                                    postalCode: "500012",
                                    addressCountry: "IN"
                                },

                                geo: {
                                    "@type": "GeoCoordinates",
                                    latitude: "17.3850",
                                    longitude: "78.4867"
                                },

                                areaServed: [
                                    "Hyderabad",
                                    "Secunderabad",
                                    "Telangana"
                                ],

                                openingHoursSpecification: [
                                    {
                                        "@type": "OpeningHoursSpecification",
                                        dayOfWeek: [
                                            "Monday",
                                            "Tuesday",
                                            "Wednesday",
                                            "Thursday",
                                            "Friday",
                                            "Saturday"
                                        ],
                                        opens: "10:00",
                                        closes: "20:30"
                                    }
                                ],

                                sameAs: [
                                    "https://www.justdial.com/Hyderabad/Savarkundla-Scales-Siddiamber-Bazar-Main-Road-Siddiamber-Bazar/040PXX40-XX40-091105150231-M9D3_BZDET",
                                    "https://www.indiamart.com/savarkundlascale/profile.html"
                                ]
                            },

                            {
                                "@context": "https://schema.org",
                                "@type": "Organization",
                                name: "Savarkundla Scales",
                                url: WEBSITE_URL,
                                logo: `${WEBSITE_URL}/images/main-logo.png`,
                                description:
                                    "Dealer of digital weighing scales, industrial weighing machines, tabletop scales, platform scales and commercial weighing solutions."
                            },

                            {
                                "@context": "https://schema.org",
                                "@type": "WebSite",
                                url: WEBSITE_URL,
                                name: "Savarkundla Scales",
                                potentialAction: {
                                    "@type": "SearchAction",
                                    target:
                                        `${WEBSITE_URL}/products?search={search_term_string}`,
                                    "query-input":
                                        "required name=search_term_string"
                                }
                            }
                        ])
                    }}
                />
            </Head>

            <main className="home-page">
                <Hero />
                <TrustedBrands />
                <ProductCategories />
                <WhyChooseUs />
                <FeaturedSolutions />
                <ServicesSupport />
                <CustomerTrust />
            </main>
        </>
    );
}