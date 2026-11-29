"use client";

import { useRef, useState } from "react";

const OPTIONS = ["Photos", "Drone", "Video"] as const;
type Option = (typeof OPTIONS)[number];

const primaryBtn =
    "inline-flex min-h-14 w-full items-center justify-center border border-[#181A1C] bg-[#181A1C] font-outfit text-[14px] font-medium uppercase tracking-[0.3em] text-white transition hover:bg-white hover:text-[#181A1C] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-[#181A1C] disabled:hover:text-white";
const inputCls =
    "min-h-14 w-full border border-[#181A1C]/20 bg-white px-4 font-outfit text-base text-[#181A1C] placeholder:text-[#181A1C]/35 outline-none transition focus:border-[#D67F1F]";
const questionCls = "font-heading text-2xl font-bold tracking-tight text-[#181A1C]";
const hintCls = "mt-2 font-outfit text-sm text-[#181A1C]/60";

export default function BookingFlow() {
    const [step, setStep] = useState(0);
    const [picked, setPicked] = useState<Option[]>([]);
    const [area, setArea] = useState("");
    const [when, setWhen] = useState("");
    const [sent, setSent] = useState(false);
    const areaRef = useRef<HTMLInputElement>(null);
    const whenRef = useRef<HTMLInputElement>(null);

    const go = (n: number) => {
        setStep(n);
        // Focus after the slide starts; preventScroll keeps the page still.
        setTimeout(() => (n === 1 ? areaRef : n === 2 ? whenRef : null)?.current?.focus({ preventScroll: true }), 350);
    };

    const toggle = (o: Option) =>
        setPicked((cur) => (cur.includes(o) ? cur.filter((x) => x !== o) : OPTIONS.filter((x) => x === o || cur.includes(x))));

    const canBook = picked.length > 0 && area.trim() !== "" && when.trim() !== "";

    const book = () => {
        if (!canBook) return;
        const services = OPTIONS.filter((o) => picked.includes(o)).join(" + ");
        // "This week" reads mid-sentence as "this week"; "ASAP" or "Dec 5" stay as typed.
        const w = when.trim().replace(/[.!]+$/, "");
        const timing = /^[A-Z][a-z]/.test(w) && !/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|mon|tue|wed|thu|fri|sat|sun)/i.test(w) ? w[0].toLowerCase() + w.slice(1) : w;
        const message = `Hi Lukas, I'd like to book ${services} in ${area.trim().replace(/[.!]+$/, "")}, ${timing}.`;
        setSent(true);
        window.location.href = `sms:+15414303372?&body=${encodeURIComponent(message)}`;
    };

    const Back = ({ to }: { to: number }) => (
        <button
            type="button"
            onClick={() => go(to)}
            className="font-outfit text-xs font-medium uppercase tracking-[0.2em] text-[#995000] transition hover:text-[#D67F1F]"
        >
            &larr; Back
        </button>
    );

    return (
        <div className="border border-[#181A1C]/10 bg-white shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
                <div className="flex min-h-6 items-center">{step > 0 && <Back to={step - 1} />}</div>
                <div className="flex items-center gap-3" aria-label={`Step ${step + 1} of 3`}>
                    {[0, 1, 2].map((i) => (
                        <span key={i} className={`h-[6px] w-[6px] transition ${i <= step ? "bg-[#D67F1F]" : "bg-[#181A1C]/15"}`} />
                    ))}
                    <span className="ml-1 font-outfit text-xs tracking-[0.2em] text-[#181A1C]/50">{step + 1} / 3</span>
                </div>
            </div>

            <div className="overflow-hidden">
                <div className="flex transition-transform duration-300 ease-out" style={{ transform: `translateX(-${step * 100}%)` }}>
                    {/* Step 1 */}
                    <div className="w-full flex-shrink-0 px-5 pt-5 pb-6 sm:px-8 sm:pb-8" inert={step !== 0}>
                        <h2 className={questionCls}>What do you need?</h2>
                        <p className={hintCls}>Pick one or more.</p>
                        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                            {OPTIONS.map((o) => {
                                const on = picked.includes(o);
                                return (
                                    <button
                                        key={o}
                                        type="button"
                                        aria-pressed={on}
                                        onClick={() => toggle(o)}
                                        className={`flex h-24 sm:h-28 min-h-14 items-center justify-center border font-outfit text-sm font-medium uppercase tracking-[0.2em] transition sm:text-base ${
                                            on ? "border-[#181A1C] bg-[#181A1C] text-white" : "border-[#181A1C]/20 bg-white text-[#181A1C] hover:border-[#181A1C]"
                                        }`}
                                    >
                                        {o}
                                    </button>
                                );
                            })}
                        </div>
                        <button type="button" disabled={picked.length === 0} onClick={() => go(1)} className={`mt-6 ${primaryBtn}`}>
                            Next
                        </button>
                    </div>

                    {/* Step 2 */}
                    <form
                        className="w-full flex-shrink-0 px-5 pt-5 pb-6 sm:px-8 sm:pb-8"
                        inert={step !== 1}
                        onSubmit={(e) => {
                            e.preventDefault();
                            if (area.trim()) go(2);
                        }}
                    >
                        <label htmlFor="book-area" className={`block ${questionCls}`}>
                            Where&apos;s the listing?
                        </label>
                        <p className={hintCls}>City or general area &mdash; no address needed.</p>
                        <input
                            id="book-area"
                            ref={areaRef}
                            type="text"
                            value={area}
                            onChange={(e) => setArea(e.target.value)}
                            placeholder="Sacramento"
                            autoComplete="address-level2"
                            enterKeyHint="next"
                            className={`mt-5 ${inputCls}`}
                        />
                        <button type="submit" disabled={!area.trim()} className={`mt-6 ${primaryBtn}`}>
                            Next
                        </button>
                    </form>

                    {/* Step 3 */}
                    <form
                        className="w-full flex-shrink-0 px-5 pt-5 pb-6 sm:px-8 sm:pb-8"
                        inert={step !== 2}
                        onSubmit={(e) => {
                            e.preventDefault();
                            book();
                        }}
                    >
                        <label htmlFor="book-when" className={`block ${questionCls}`}>
                            When do you need it?
                        </label>
                        <p className={hintCls}>A day, a week, or &ldquo;ASAP&rdquo;.</p>
                        <input
                            id="book-when"
                            ref={whenRef}
                            type="text"
                            value={when}
                            onChange={(e) => setWhen(e.target.value)}
                            placeholder="This week"
                            enterKeyHint="send"
                            className={`mt-5 ${inputCls}`}
                        />
                        <button type="submit" disabled={!canBook} className={`mt-6 ${primaryBtn}`}>
                            Book
                        </button>
                        {sent && (
                            <p className="mt-4 text-center font-outfit text-sm text-[#181A1C]/70">
                                Opening your messages&hellip; If nothing happened, text{" "}
                                <a href="sms:+15414303372" className="text-[#995000] underline underline-offset-4 hover:text-[#D67F1F]">
                                    (541) 430-3372
                                </a>
                                .
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
