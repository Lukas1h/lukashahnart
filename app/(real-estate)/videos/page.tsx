import type { Metadata } from "next";
import Header from "../Header";

export const metadata: Metadata = {
    title: "Video Portfolio | Hahn Media",
    description: "Cinematic real estate walkthrough videos by Hahn Media: listings across Oregon, SW Washington, Sacramento and Southern California.",
    alternates: { canonical: "/videos" },
};

const videos = [
    { id: "NVY-MTRMcPA", title: "Summit Sky", place: "Eugene, Oregon" },
    { id: "pYjeklEaM8U", title: "Timberline Hills", place: "Eugene, Oregon" },
    { id: "peNBeuqA410", title: "Arline Way", place: "Eugene, Oregon" },
    { id: "gB_GGJD2IMQ", title: "Woodland Drive", place: "Roseburg, Oregon" },
];

export default function VideosPage() {
    return (
        <div id="top" className="min-h-screen flex flex-col font-sans bg-white">
            <Header />
            <section className="w-full px-4 pt-28 pb-12 md:pt-36 md:pb-16">
                <div className="mx-auto max-w-5xl">
                    <p className="mb-3 text-center font-outfit text-xs font-medium uppercase tracking-[0.4em] text-[#995000]">Video</p>
                    <h1 className="mb-8 text-center font-heading text-3xl font-bold tracking-tight text-[#181A1C] md:mb-10 md:text-4xl">
                        Video Portfolio
                    </h1>
                    <div className="flex flex-col gap-2 sm:gap-3">
                        {videos.map((v) => (
                            <div key={v.id}>
                                <div className="relative aspect-video w-full overflow-hidden bg-[#F9F4F1]">
                                    <iframe
                                        src={`https://www.youtube-nocookie.com/embed/${v.id}`}
                                        title={v.title}
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full"
                                    />
                                </div>
                                <p className="mt-2 font-outfit text-[11px] uppercase tracking-[0.2em] text-[#181A1C]/60">
                                    {v.title} &middot; {v.place}
                                </p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 flex flex-col items-center text-center">
                        <a
                            href="/api/area/vcard"
                            className="inline-flex min-h-14 w-full max-w-[380px] items-center justify-center border border-[#181A1C] bg-[#181A1C] font-outfit text-[14px] font-medium uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-[#181A1C]"
                        >
                            Save our contact
                        </a>
                        <a href="/" className="mt-6 font-outfit text-xs font-medium uppercase tracking-[0.2em] text-[#995000] transition hover:text-[#D67F1F]">
                            &larr; Back to home
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
