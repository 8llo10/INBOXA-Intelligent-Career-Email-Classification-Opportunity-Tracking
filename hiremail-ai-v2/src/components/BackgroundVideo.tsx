"use client";

import { useEffect, useState } from "react";

export default function BackgroundVideo() {
    const [src, setSrc] = useState<string | null>(null);

    useEffect(() => {
        const mobile = window.matchMedia("(max-width: 800px)");
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

        const selectVideo = () => {
            setSrc(reducedMotion.matches
                ? null
                : mobile.matches
                    ? "/videos/background-mobile.mp4"
                    : "/videos/background-desktop.mp4");
        };

        // Defer nonessential video until the initial interface can render.
        const timer = window.setTimeout(selectVideo, 350);
        mobile.addEventListener("change", selectVideo);
        reducedMotion.addEventListener("change", selectVideo);

        return () => {
            window.clearTimeout(timer);
            mobile.removeEventListener("change", selectVideo);
            reducedMotion.removeEventListener("change", selectVideo);
        };
    }, []);

    if (!src) return null;

    return (
        <video
            key={src}
            className="background-video"
            src={src}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
        />
    );
}
