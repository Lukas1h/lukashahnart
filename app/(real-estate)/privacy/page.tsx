import type { Metadata } from "next";
import Header from "../Header";

export const metadata: Metadata = {
    title: "Privacy Policy | Hahn Media",
    description: "How Hahn Media collects, uses and protects the information you share with us.",
    alternates: { canonical: "/privacy" },
};

const UPDATED = "December 14, 2026";

const sections: { title: string; body: React.ReactNode }[] = [
    {
        title: "Who we are",
        body: (
            <p>
                Hahn Media (&ldquo;we,&rdquo; &ldquo;us&rdquo;) is a real estate photography and video business run by Lukas Hahn, serving
                Oregon, Vancouver, Washington, the Sacramento area and Southern California. This policy explains what information we collect through
                lukashahn.media, our forms and ads, and when you contact us, and how we use it.
            </p>
        ),
    },
    {
        title: "Information we collect",
        body: (
            <>
                <p>We collect information you give us directly, such as:</p>
                <ul>
                    <li>Your name, phone number, email address, brokerage and business details.</li>
                    <li>Property addresses, listing details, access notes and shoot dates when you book or ask about a shoot.</li>
                    <li>Anything you send us by text, email, phone, our website or a lead form (including forms on Facebook and Instagram).</li>
                    <li>Billing details needed to invoice you. Card payments are handled by our payment processor; we never see or store full card numbers.</li>
                </ul>
                <p>
                    We also collect basic, anonymous usage data (pages visited, referring site, device and browser type) through privacy-friendly
                    analytics to understand how the site is used. Our analytics do not use cookies to track you across other sites.
                </p>
                <p>
                    We may also use publicly available business contact information for real estate professionals, such as details from
                    public listings and brokerage websites, to reach out about our services.
                </p>
            </>
        ),
    },
    {
        title: "How we use it",
        body: (
            <ul>
                <li>To respond to your questions and give you quotes.</li>
                <li>To schedule, shoot, edit and deliver your photos, video and other media.</li>
                <li>To send invoices, receipts and appointment reminders.</li>
                <li>To occasionally let you know about our services. You can ask us to stop at any time.</li>
                <li>To improve our website and services, and to keep our business records.</li>
            </ul>
        ),
    },
    {
        title: "Text messages",
        body: (
            <p>
                If you give us your mobile number, we may text you about your inquiry, bookings and deliveries. Message and data rates may
                apply. Reply STOP to opt out at any time, or HELP for help. We do not sell or share your mobile number or text messaging
                consent with third parties for their marketing.
            </p>
        ),
    },
    {
        title: "How we share it",
        body: (
            <>
                <p>We do not sell your personal information. We share it only as needed to run our business:</p>
                <ul>
                    <li>With photographers and editors who work with us, so they can complete your shoot.</li>
                    <li>With service providers that host our website, send messages and emails, store files and process payments.</li>
                    <li>With advertising platforms (such as Meta) when you submit one of their lead forms, as described in their own policies.</li>
                    <li>When required by law, or to protect our rights and the safety of others.</li>
                </ul>
            </>
        ),
    },
    {
        title: "How long we keep it",
        body: (
            <p>
                We keep your information for as long as we have a working relationship with you, and afterward as long as needed for our
                records, taxes and legal obligations. You can ask us to delete it at any time.
            </p>
        ),
    },
    {
        title: "Your choices",
        body: (
            <p>
                You can ask us what information we have about you, ask us to correct or delete it, or ask us to stop contacting you. Just
                email or text us using the details below and we&apos;ll take care of it.
            </p>
        ),
    },
    {
        title: "Security",
        body: (
            <p>
                We use reasonable measures to protect your information, but no method of storage or transmission over the internet is
                completely secure.
            </p>
        ),
    },
    {
        title: "Children",
        body: <p>Our services are for businesses and adults. We do not knowingly collect information from children under 13.</p>,
    },
    {
        title: "Changes to this policy",
        body: (
            <p>
                We may update this policy from time to time. The date at the top shows when it last changed.
            </p>
        ),
    },
    {
        title: "Contact us",
        body: (
            <p>
                Hahn Media &middot; Lukas Hahn
                <br />
                Email: <a href="mailto:lukas@lukashahn.media">lukas@lukashahn.media</a>
                <br />
                Phone / text: <a href="tel:+15414303372">(541) 430-3372</a>
            </p>
        ),
    },
];

export default function PrivacyPage() {
    return (
        <div id="top" className="min-h-screen flex flex-col font-sans bg-white">
            <Header />
            <section className="w-full px-4 pt-28 pb-16 md:pt-36 md:pb-24">
                <div className="mx-auto max-w-2xl">
                    <h1 className="text-center font-heading text-4xl font-bold leading-[1.1] tracking-tight text-[#181A1C] md:text-5xl">
                        Privacy Policy
                    </h1>
                    <div className="mx-auto mt-5 h-[2px] w-11 bg-[#995000]" />
                    <p className="mt-5 text-center font-outfit text-sm text-[#181A1C]/55">Last updated {UPDATED}</p>

                    <div className="mt-12 space-y-10 font-outfit text-base leading-relaxed text-[#181A1C]/80 [&_a]:text-[#995000] [&_a]:underline [&_li]:mt-1.5 [&_p+p]:mt-4 [&_p+ul]:mt-3 [&_ul+p]:mt-4 [&_ul]:list-disc [&_ul]:pl-5">
                        {sections.map((s) => (
                            <div key={s.title}>
                                <h2 className="mb-3 font-heading text-xl font-bold tracking-tight text-[#181A1C] md:text-2xl">{s.title}</h2>
                                {s.body}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
