import type { Metadata } from "next";
import Header from "../Header";
import BookingFlow from "./BookingFlow";

export const metadata: Metadata = {
    title: "Book Real Estate Photography, Drone & Video | Hahn Media",
    description:
        "Book real estate photography, drone and walkthrough video in Oregon, Washington or Sacramento. Pick what you need, tell me where and when, and text to book. Usually shot the same or next day.",
    alternates: { canonical: "/book" },
};

export default function BookPage() {
    return (
        <div id="top" className="min-h-screen flex flex-col font-sans bg-white">
            <Header />
            <section className="w-full px-4 pt-28 pb-12 text-center md:pt-36 md:pb-16">
                <p className="mb-5 font-outfit text-[10px] font-medium uppercase tracking-[0.35em] text-[#995000] sm:text-xs sm:tracking-[0.4em]">
                    Oregon &middot; Washington &middot; Sacramento
                </p>
                <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-[#181A1C] md:text-5xl">Book a Shoot</h1>
                <div className="mx-auto mt-5 h-[2px] w-11 bg-[#995000]" />
                <p className="mx-auto mt-5 max-w-md font-outfit text-base text-[#181A1C]/75 sm:text-lg">
                    Pick what you need, where and when. It opens a text to me, and I&apos;ll confirm your time.
                </p>
                <div className="mx-auto mt-8 max-w-[560px] text-left">
                    <BookingFlow />
                </div>
                <p className="mx-auto mt-12 max-w-xl font-outfit text-xs leading-relaxed text-[#181A1C]/55 sm:text-sm">
                    Real estate photography, aerial drone photos and cinematic walkthrough video for listing agents across Oregon (Portland,
                    Eugene, Salem, Bend, Medford, Roseburg, the Oregon Coast), Vancouver, Washington and the Sacramento area. Photos edited by
                    hand and delivered the next morning.
                </p>
            </section>
        </div>
    );
}
