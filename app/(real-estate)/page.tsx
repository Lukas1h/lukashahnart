import Image from "next/image";
import Header from "./Header";
import HeroVideo from "./HeroVideo";
import RecentListings from "./RecentListings";

type Photo = { src: string; alt: string };

// Same photos and order as the agent page gallery.
const p: Photo[] = (
    [
        ["pf-01", "Dining nook with round wood table, woven pendant light and garden windows"],
        ["pf-02", "Living room with black tile fireplace, white sofa and large windows"],
        ["pf-03", "Kitchen with light oak cabinets, navy island and glass globe pendants"],
        ["pf-04", "Kitchen with black cabinets, black island and sliding door to deck"],
        ["wendy-twilight-door", "Front door close-up at twilight"],
        ["pf-06", "Empty room with large windows overlooking autumn trees"],
        ["pf-07", "Kitchen counter detail with light wood cabinets and stainless range hood"],
        ["pf-08", "Kitchen sink with black faucet below window of red autumn leaves"],
        ["pf-09", "Bedroom with peach bedding, brass floor lamp and leaning wood mirror"],
        ["pf-05", "Empty living room with vaulted wood-beam ceiling, arched windows and red rug"],
        ["pf-11", "Bathroom with wood vanity, marble counter and glass walk-in shower"],
        ["wendy-kitchen", "Bright modern kitchen"],
        ["pf-13", "Open kitchen and dining space with white cabinets, island and ceiling fan"],
        ["pf-14", "Empty bedroom with wood floors and window framing autumn hillside views"],
        ["pf-19", "Aerial drone view of house in autumn woods with mountains beyond"],
        ["pf-16", "Exterior of sage green ranch house with white garage door and lawn"],
        ["pf-20", "Covered patio with wood pergola roof, stone columns and fenced garden"],
        ["wendy-twilight-wide", "House exterior at twilight"],
        ["pf-15", "Exterior of olive-green house with brick chimney and two-car garage"],
        ["pf-17", "Aerial drone view of house and fenced acreage surrounded by autumn woods"],
    ] as const
).map(([key, alt]) => ({ src: `https://r.lukashahn.media/agent-page/${key}.jpg`, alt }));

// First full-width image: two of Lukas's flyers on a table (print media). p[9] is left out.
const FLYERS_MOCKUP: Photo = {
    src: "https://r.lukashahn.media/agent-page/flyers-mockup.jpg",
    alt: "Two custom real estate listing flyers printed on a wood table",
};

const photoAlt = (alt: string) => `${alt} — real estate photography by Hahn Media`;

const VCARD = "/api/area/vcard";

function FeaturePhoto({ photo }: { photo: Photo }) {
    return (
        <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#F9F4F1]">
            <Image src={photo.src} alt={photoAlt(photo.alt)} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
        </div>
    );
}

function PhotoGrid({ photos, priority = false }: { photos: Photo[]; priority?: boolean }) {
    return (
        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {photos.map((ph, i) => (
                <div key={ph.src} className="relative aspect-[3/2] overflow-hidden bg-[#F9F4F1]">
                    <Image
                        src={ph.src}
                        alt={photoAlt(ph.alt)}
                        fill
                        priority={priority && i < 4}
                        sizes="(min-width: 1024px) 256px, 50vw"
                        className="object-cover"
                    />
                </div>
            ))}
        </div>
    );
}

const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://www.lukashahn.media/#business",
    name: "Hahn Media",
    description:
        "Real estate photography, cinematic walkthrough video, drone photography, and floor plans for agents across Oregon, Southwest Washington, the Sacramento area and Southern California.",
    url: "https://www.lukashahn.media",
    image: "https://www.lukashahn.media/real-estate/gallery/01.jpg",
    logo: "https://www.lukashahn.media/favicon.svg",
    email: "lukas@lukashahn.media",
    telephone: "+1-541-430-3372",
    founder: { "@type": "Person", name: "Lukas Hahn" },
    hasMap: "https://maps.google.com/?cid=15332850986364745694",
    sameAs: ["https://maps.google.com/?cid=15332850986364745694", "https://www.instagram.com/hahn__media"],
    address: {
        "@type": "PostalAddress",
        addressLocality: "Roseburg",
        addressRegion: "OR",
        addressCountry: "US",
    },
    areaServed: [
        { "@type": "State", name: "Oregon" },
        { "@type": "City", name: "Portland", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Eugene", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Springfield", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Salem", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Corvallis", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Bend", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Medford", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Roseburg", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Grants Pass", containedInPlace: { "@type": "State", name: "Oregon" } },
        { "@type": "City", name: "Vancouver", containedInPlace: { "@type": "State", name: "Washington" } },
        { "@type": "City", name: "Sacramento", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "City", name: "Riverside", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "City", name: "San Bernardino", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "City", name: "Ontario", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "City", name: "Temecula", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "City", name: "Palm Springs", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "City", name: "Victorville", containedInPlace: { "@type": "State", name: "California" } },
        { "@type": "AdministrativeArea", name: "Oregon Coast" },
        { "@type": "AdministrativeArea", name: "Clark County, Washington" },
        { "@type": "AdministrativeArea", name: "Sacramento County, California" },
        { "@type": "AdministrativeArea", name: "Inland Empire, California" },
    ],
    knowsAbout: ["Real estate photography", "Real estate video", "Drone photography", "Floor plans", "Virtual staging", "Print media"],
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Real estate media",
        itemListElement: [
            "Interior & Exterior Photography",
            "Drone / Aerial Photography",
            "Cinematic Walkthrough Video",
            "Social Media Reels",
            "Floor Plans",
            "Custom Flyers",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, serviceType: "Real estate photography and video" } })),
    },
};

// Hidden for now (Lukas, 2026-11-29).
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function DidYouKnow() {
    return (
            <section className="w-full bg-white px-4 py-12 md:py-16">
                <div className="mx-auto max-w-3xl">
                    <p className="mb-3 text-center font-outfit text-xs font-medium uppercase tracking-[0.4em] text-[#995000]">
                        Did You Know
                    </p>
                    <p className="mx-auto max-w-xl text-center font-heading text-lg italic leading-relaxed text-[#181A1C] md:text-xl">
                        Buyers decide whether to walk through the door before they ever leave their couch.
                        <br />
                        Your photos and video are the gatekeeper.
                    </p>
                    <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
                        <div className="text-center sm:border-r sm:border-[#181A1C]/15 sm:px-4">
                            <p className="font-heading text-4xl font-bold text-[#D67F1F]">3 wks</p>
                            <p className="mt-2 font-outfit text-sm text-[#181A1C]/75">
                                faster sale on homes $400K+ with professional photos
                            </p>
                        </div>
                        <div className="text-center sm:border-r sm:border-[#181A1C]/15 sm:px-4">
                            <p className="font-heading text-4xl font-bold text-[#D67F1F]">63%</p>
                            <p className="mt-2 font-outfit text-sm text-[#181A1C]/75">
                                of buyers skip listings with poor-quality photos
                            </p>
                        </div>
                        <div className="text-center sm:px-4">
                            <p className="font-heading text-4xl font-bold text-[#D67F1F]">403%</p>
                            <p className="mt-2 font-outfit text-sm text-[#181A1C]/75">
                                more inquiries on listings with video
                            </p>
                        </div>
                    </div>
                </div>
            </section>
    );
}

export default function Home() {
    return (
        <div id="top" className="min-h-screen flex flex-col font-sans bg-white">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <Header />

            {/* Cinematic headline */}
            <section className="w-full px-4 pt-28 pb-8 text-center md:pt-32">
                <p className="mb-4 font-outfit text-xs font-medium uppercase tracking-[0.3em] text-[#995000] sm:text-sm md:text-base md:tracking-[0.35em]">
                    Oregon &middot; Washington &middot; Southern California
                </p>
                <h1 className="mx-auto max-w-3xl font-heading text-3xl font-bold leading-[1.15] tracking-tight text-[#181A1C] md:text-5xl">
                    Real Estate Photography &amp; Video
                </h1>
                <a
                    href="/book"
                    className="mt-7 inline-flex min-h-14 w-full max-w-[320px] items-center justify-center border border-[#181A1C] bg-[#181A1C] font-outfit text-[14px] font-medium uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-[#181A1C]"
                >
                    Book a shoot
                </a>
            </section>

            {/* Hero video + photo portfolio */}
            <section id="portfolio" className="w-full scroll-mt-24 bg-white px-4 pb-12 md:pb-16">
                <div className="mx-auto max-w-5xl">
                    <div className="relative aspect-video w-full overflow-hidden bg-[#F9F4F1]">
                        <HeroVideo
                            src="https://tlsowjhy8o8pcgzv.public.blob.vercel-storage.com/agent-page/video/summit-W66dQpoAjQ1jYaKOQy86QRpwO0TxWZ.mp4"
                            poster="https://tlsowjhy8o8pcgzv.public.blob.vercel-storage.com/agent-page/video/summit-zW9Iy0d3hmmQe2OcnPBTxFIN9s2wj8.jpg"
                            title="Summit Sky"
                        />
                    </div>
                    <div className="mt-2 flex flex-col gap-2 sm:mt-3 sm:gap-3">
                        <PhotoGrid photos={p.slice(1, 9)} priority />
                        <FeaturePhoto photo={FLYERS_MOCKUP} />
                        <PhotoGrid photos={p.slice(10, 18)} />
                        <FeaturePhoto photo={p[0]} />
                    </div>
                </div>
            </section>

            {/* Recent Listings (from LeadFinder) */}
            <RecentListings />

            {/* Service Areas */}
            <section id="areas" className="w-full scroll-mt-24 bg-[#F9F4F1] px-4 pt-10 pb-12 md:pt-14 md:pb-16">
                <div className="mx-auto max-w-5xl">
                    <p className="mb-3 text-center font-outfit text-xs font-medium uppercase tracking-[0.4em] text-[#995000]">
                        Service Areas
                    </p>
                    <h2 className="mb-6 text-center font-heading text-3xl font-bold tracking-tight text-[#181A1C] md:text-4xl">
                        Where We Shoot
                    </h2>
                    <p className="mx-auto mb-12 max-w-2xl text-center font-outfit text-base text-[#181A1C]/80 sm:text-lg md:mb-10">
                        Shooting listings across the West Coast. Photos delivered in 24 hours, wherever the listing is.
                    </p>

                    <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { href: "/portland", region: "Portland Metro & SW Washington", towns: "Portland, Beaverton, Hillsboro, Lake Oswego, Oregon City, Gresham, Vancouver WA, Camas" },
                            { href: "/eugene", region: "Eugene & Springfield", towns: "Eugene, Springfield, Creswell, Junction City, Veneta, Cottage Grove" },
                            { href: "/salem", region: "Salem, Corvallis & Albany", towns: "Salem, Keizer, Corvallis, Albany, Monmouth, Lebanon" },
                            { href: "/roseburg", region: "Roseburg & Douglas County", towns: "Roseburg, Sutherlin, Winston, Myrtle Creek, Canyonville" },
                            { href: "/medford", region: "Southern Oregon", towns: "Medford, Grants Pass, Ashland, Central Point, Klamath Falls" },
                            { href: "/oregon-coast", region: "Oregon Coast", towns: "Lincoln City, Newport, Depoe Bay, Tillamook, Pacific City, Manzanita" },
                            { href: "/sacramento", region: "Sacramento, California", towns: "Sacramento, Roseville, Folsom, Elk Grove, Rocklin, Davis" },
                            { href: "/inland-empire", region: "Southern California", towns: "Riverside, San Bernardino, Ontario, Rancho Cucamonga, Corona, Temecula, Murrieta, Palm Springs" },
                            { href: "/riverside", region: "Riverside, California", towns: "Riverside, Corona, Moreno Valley, Jurupa Valley, Eastvale, Norco" },
                            { href: "/san-bernardino", region: "San Bernardino, California", towns: "San Bernardino, Redlands, Rialto, Colton, Highland, Loma Linda" },
                            { href: "/ontario", region: "Ontario, California", towns: "Ontario, Rancho Cucamonga, Chino, Chino Hills, Fontana, Upland" },
                            { href: "/temecula", region: "Temecula, California", towns: "Temecula, Murrieta, Menifee, Lake Elsinore, Hemet, Perris" },
                            { href: "/palm-springs", region: "Palm Springs & Coachella Valley", towns: "Palm Springs, Palm Desert, Cathedral City, Rancho Mirage, La Quinta, Indio" },
                            { href: "/victorville", region: "Victorville & High Desert", towns: "Victorville, Apple Valley, Hesperia, Adelanto, Barstow, Phelan" },
                            { href: null, region: "Central Oregon", towns: "Bend, Redmond, Sisters, Sunriver" },
                        ].map(({ href, region, towns }) => (
                            <div key={region} className="border-t border-[#181A1C]/15 pt-6">
                                <div className="flex items-baseline gap-3">
                                    <span className="h-[6px] w-[6px] flex-shrink-0 bg-[#D67F1F]" />
                                    <h3 className="font-heading text-lg font-bold text-[#181A1C]">
                                        {href ? (
                                            <a href={href} className="transition hover:text-[#D67F1F]">
                                                {region}
                                            </a>
                                        ) : (
                                            region
                                        )}
                                    </h3>
                                </div>
                                <p className="mt-3 font-outfit text-sm leading-relaxed text-[#181A1C]/70 sm:text-base">{towns}</p>
                                {href && (
                                    <a href={href} className="mt-3 inline-block font-outfit text-xs font-medium uppercase tracking-[0.2em] text-[#995000] transition hover:text-[#D67F1F]">
                                        Photography in {region.split(/[,&]/)[0].trim()} &rarr;
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>

                    <p className="mt-10 text-center font-outfit text-sm text-[#181A1C]/70 sm:text-base">
                        Don&apos;t see your town?{" "}
                        <a href="#save-contact" className="text-[#995000] underline underline-offset-4 hover:text-[#D67F1F]">
                            Reach out
                        </a>{" "}
                        &mdash; I probably cover it.
                    </p>
                </div>
            </section>

            {/* Services */}
            <section id="services" className="w-full scroll-mt-24 bg-white px-4 pt-10 pb-12 md:pt-14 md:pb-16">
                <div className="mx-auto max-w-2xl">
                    <p className="mb-3 text-center font-outfit text-xs font-medium uppercase tracking-[0.4em] text-[#995000]">
                        Services
                    </p>
                    <h2 className="mb-8 text-center font-heading text-3xl font-bold tracking-tight text-[#181A1C] md:mb-10 md:text-4xl">
                        Services
                    </h2>

                    <div className="flex flex-col gap-4">
                        {[
                            "Interior & Exterior Photography",
                            "Drone / Aerial Photography",
                            "Cinematic Walkthrough Video",
                            "Social Media Reels",
                            "Floor Plans",
                            "Custom Flyers",
                        ].map((service) => (
                            <div key={service} className="flex items-baseline gap-3">
                                <span className="h-[6px] w-[6px] flex-shrink-0 bg-[#D67F1F]" />
                                <span className="font-outfit text-base text-[#181A1C] sm:text-lg">{service}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-10">
                        <a href="#portfolio" className="font-outfit text-xs font-medium uppercase tracking-[0.2em] text-[#995000] transition hover:text-[#D67F1F]">
                            See photo portfolio &rarr;
                        </a>
                        <a href="/videos" className="font-outfit text-xs font-medium uppercase tracking-[0.2em] text-[#995000] transition hover:text-[#D67F1F]">
                            See video portfolio &rarr;
                        </a>
                    </div>

                    <div className="mt-8 bg-[#F9F4F1] px-5 py-4">
                        <p className="font-outfit text-sm text-[#181A1C] sm:text-base">Photos delivered in 24 hours.</p>
                    </div>

                </div>
            </section>

            {/* Book (the website's call to action; Save contact is the secondary) */}
            <section id="save-contact" className="w-full scroll-mt-24 border-t border-[#181A1C]/10 bg-white px-4 py-12 md:py-16">
                <div className="mx-auto flex max-w-xl flex-col items-center text-center">
                    <h2 className="font-heading text-3xl font-bold tracking-tight text-[#181A1C] md:text-4xl">
                        Book your next listing
                    </h2>
                    <p className="mt-5 font-outfit text-base text-[#181A1C]/75 sm:text-lg">
                        Takes a minute. Pick the days that work and we&apos;ll confirm your time.
                    </p>
                    <a
                        href="/book"
                        className="mt-7 inline-flex min-h-14 w-full max-w-[380px] items-center justify-center border border-[#181A1C] bg-[#181A1C] font-outfit text-[14px] font-medium uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-[#181A1C]"
                    >
                        Book a shoot
                    </a>
                    <a
                        href={VCARD}
                        className="mt-4 inline-flex min-h-14 w-full max-w-[380px] items-center justify-center border border-[#181A1C] bg-white font-outfit text-[14px] font-medium uppercase tracking-[0.3em] text-[#181A1C] transition hover:bg-[#181A1C] hover:text-white"
                    >
                        Save contact
                    </a>
                    <p className="mt-5 font-outfit text-sm text-[#181A1C]/60">
                        Rather text?{" "}
                        <a href="sms:+15414303372" className="text-[#995000] underline underline-offset-4 hover:text-[#D67F1F]">
                            (541) 430-3372
                        </a>
                    </p>
                </div>
            </section>

        </div>
    );
}
