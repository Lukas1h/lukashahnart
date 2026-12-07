"use client";

import { useState } from "react";

const links = [
    { href: "/#portfolio", label: "Portfolio" },
    { href: "/#services", label: "Services" },
    { href: "/#areas", label: "Areas" },
];

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-[#181A1C]/10 bg-white/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
                <a href="#top" className="flex flex-col leading-none">
                    <span className="font-heading text-2xl font-bold tracking-tight text-[#181A1C] sm:text-3xl">
                        Hahn Media
                    </span>
                    <span className="mt-0.5 font-outfit text-[9px] font-medium uppercase tracking-[0.3em] text-[#181A1C]/70 sm:text-[10px]">
                        Real Estate Photo &amp; Video
                    </span>
                </a>

                <nav className="ml-auto mr-8 hidden items-center gap-8 md:gap-10 sm:flex">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="font-outfit text-sm font-medium uppercase tracking-[0.2em] text-[#181A1C] transition hover:text-[#D67F1F]"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-8">
                    <div className="flex items-center gap-2 sm:gap-3">
                    <a
                        href="/book"
                        className="inline-flex min-h-11 items-center whitespace-nowrap border border-[#181A1C] bg-[#181A1C] px-3 font-outfit text-[10px] font-medium uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#181A1C] sm:px-5 sm:text-xs sm:tracking-[0.3em]"
                    >
                        Book
                    </a>
                    <a
                        href="/api/area/vcard"
                        className="inline-flex min-h-11 items-center whitespace-nowrap border border-[#181A1C] px-3 font-outfit text-[10px] font-medium uppercase tracking-[0.2em] text-[#181A1C] transition hover:bg-[#181A1C] hover:text-white sm:px-5 sm:text-xs sm:tracking-[0.3em]"
                    >
                        Save<span className="hidden sm:inline">&nbsp;contact</span>
                    </a>
                    </div>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Toggle menu"
                        className="flex h-11 w-8 flex-col items-center justify-center gap-1.5 sm:hidden"
                    >
                        <span className={`h-px w-6 bg-[#181A1C] transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
                        <span className={`h-px w-6 bg-[#181A1C] transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
                    </button>
                </div>
            </div>

            {open && (
                <nav className="flex flex-col border-t border-[#181A1C]/10 px-4 pb-6 sm:hidden">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="py-3 font-outfit text-sm font-medium uppercase tracking-[0.2em] text-[#181A1C]"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="/book"
                        onClick={() => setOpen(false)}
                        className="py-3 font-outfit text-sm font-medium uppercase tracking-[0.2em] text-[#995000]"
                    >
                        Book a shoot
                    </a>
                    <a
                        href="/api/area/vcard"
                        onClick={() => setOpen(false)}
                        className="py-3 font-outfit text-sm font-medium uppercase tracking-[0.2em] text-[#181A1C]"
                    >
                        Save contact
                    </a>
                </nav>
            )}
        </header>
    );
}
