"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function useScroll() {
    const rafId = useRef<number | null>(null);

    useEffect(() => {
        // Initialize Lenis for smooth scrolling
        lenisInstance = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 2,
            infinite: false,
        });

        // RAF loop for Lenis
        function raf(time: number) {
            lenisInstance?.raf(time);
            rafId.current = requestAnimationFrame(raf);
        }

        rafId.current = requestAnimationFrame(raf);

        // Add lenis class to html
        document.documentElement.classList.add("lenis", "lenis-smooth");

        return () => {
            if (rafId.current) {
                cancelAnimationFrame(rafId.current);
            }
            lenisInstance?.destroy();
            document.documentElement.classList.remove("lenis", "lenis-smooth");
        };
    }, []);

    return lenisInstance;
}

export function getLenis() {
    return lenisInstance;
}

// Get scroll progress (0 to 1)
export function useScrollProgress() {
    const progress = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            progress.current =
                scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return progress;
}
