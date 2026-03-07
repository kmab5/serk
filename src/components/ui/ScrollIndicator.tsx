"use client";

import { useTranslations } from "next-intl";
import { useState, useEffect } from "react";

export default function ScrollIndicator() {
    const t = useTranslations("hero");
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const handleScroll = () => {
            const scrollHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress = (window.scrollY / scrollHeight) * 100;
            setScrollProgress(progress);
            setIsVisible(window.scrollY < 100);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Scroll Hint - Bottom center */}
            <div
                className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 transition-opacity duration-500 ${isVisible ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
                <span className="text-brand-white/50 text-sm">
                    {t("scrollHint")}
                </span>
                <div className="w-6 h-10 border-2 border-brand-white/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-3 bg-primary rounded-full animate-bounce" />
                </div>
            </div>

            {/* Progress indicator - Right side */}
            <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col items-center gap-4">
                {["home", "about", "services", "contact"].map(
                    (section, index) => {
                        const sectionProgress = (index / 3) * 100;
                        const isActive =
                            scrollProgress >= sectionProgress &&
                            scrollProgress < sectionProgress + 25;

                        return (
                            <button
                                key={section}
                                onClick={() => {
                                    const element =
                                        document.getElementById(section);
                                    element?.scrollIntoView({
                                        behavior: "smooth",
                                    });
                                }}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                    isActive
                                        ? "bg-primary scale-125"
                                        : "bg-brand-white/30 hover:bg-brand-white/50"
                                }`}
                                aria-label={`Go to ${section}`}
                            />
                        );
                    },
                )}

                {/* Progress line */}
                <div className="absolute top-0 bottom-0 w-0.5 bg-brand-white/10 -z-10">
                    <div
                        className="w-full bg-primary transition-all duration-300"
                        style={{ height: `${scrollProgress}%` }}
                    />
                </div>
            </div>
        </>
    );
}
