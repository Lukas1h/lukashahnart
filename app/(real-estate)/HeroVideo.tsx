"use client";

import { useEffect, useRef } from "react";

/**
 * The hero video as a plain muted, looping, inline <video> of the self-hosted
 * file (same one the agent portfolio pages use), so there's no YouTube title
 * bar, logo or play button at any point. The poster shows until the first
 * frame is ready. If the browser blocks autoplay (iOS Low Power Mode), its
 * play button is hidden (globals.css, .bare-video) and playback is retried on
 * the first touch or scroll.
 */
export default function HeroVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    useEffect(() => {
        const v = ref.current;
        if (!v) return;
        const tryPlay = () => {
            v.muted = true;
            v.play().catch(() => {});
        };
        tryPlay();
        const events = ["touchstart", "scroll", "click"] as const;
        const onFirst = () => {
            tryPlay();
            if (!v.paused) events.forEach((e) => window.removeEventListener(e, onFirst));
        };
        events.forEach((e) => window.addEventListener(e, onFirst, { passive: true }));
        return () => events.forEach((e) => window.removeEventListener(e, onFirst));
    }, []);
    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            title={title}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            controls={false}
            className="bare-video pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
    );
}
