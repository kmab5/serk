"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, useMemo } from "react";

export default function SectionOverlays() {
    const t = useTranslations();
    const [activeSection, setActiveSection] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [visibleSections, setVisibleSections] = useState<Set<number>>(
        new Set([0]),
    );

    useEffect(() => {
        const handleScroll = () => {
            const scrollHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress =
                scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
            setScrollProgress(progress);

            // Determine active section (0-3)
            const section = Math.min(3, Math.floor(progress * 4.5));
            setActiveSection(section);

            // Track which sections have been visited for animation triggers
            setVisibleSections((prev) => {
                if (prev.has(section)) return prev;
                return new Set([...prev, section]);
            });
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Calculate opacity for each section based on scroll
    const getSectionOpacity = (sectionIndex: number) => {
        const sectionStart = sectionIndex / 4.5;
        const sectionEnd = (sectionIndex + 1) / 4.5;
        const sectionMid = (sectionStart + sectionEnd) / 2;

        if (
            scrollProgress < sectionStart - 0.02 ||
            scrollProgress > sectionEnd + 0.02
        )
            return 0;

        // Fade in during first half, fade out during second half
        if (scrollProgress < sectionMid) {
            return Math.min(1, (scrollProgress - sectionStart) / 0.04);
        } else {
            return Math.max(0, 1 - (scrollProgress - sectionMid) / 0.08);
        }
    };

    // Animation class helper - only animate when section first becomes visible
    const getAnimClass = (
        sectionIndex: number,
        baseClass: string,
        delay: number = 0,
    ) => {
        const isVisible =
            visibleSections.has(sectionIndex) && activeSection === sectionIndex;
        const delayClass = delay > 0 ? ` delay-${delay}` : "";
        return isVisible ? `${baseClass}${delayClass}` : "opacity-0";
    };

    return (
        <>
            {/* Hero Section Overlay */}
            <div
                className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
                style={{
                    opacity: activeSection === 0 ? 1 : getSectionOpacity(0),
                }}>
                <div className="text-center max-w-4xl px-6">
                    {/* Main logo text with special glow animation */}
                    <h1
                        className={`text-5xl md:text-7xl lg:text-9xl font-bold mb-6 ${getAnimClass(0, "animate-blur-in")}`}>
                        <span className="text-gradient-primary animate-glow-pulse">
                            ሰርክ
                        </span>
                    </h1>

                    {/* Company name with letter spacing animation */}
                    <div
                        className={`mb-6 ${getAnimClass(0, "animate-letter-spacing", 200)}`}>
                        <span className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-[0.3em] text-brand-white/90">
                            SERK
                        </span>
                    </div>

                    {/* Tagline with slide-in effect */}
                    <p
                        className={`text-xl md:text-2xl lg:text-3xl text-brand-white mb-6 font-light ${getAnimClass(0, "animate-fade-in-up", 400)}`}>
                        {t("hero.tagline")}
                    </p>

                    {/* Subtitle with blur-in effect */}
                    <p
                        className={`text-base md:text-lg text-brand-white/70 max-w-2xl mx-auto mb-10 ${getAnimClass(0, "animate-blur-in", 600)}`}>
                        {t("hero.subtitle")}
                    </p>

                    {/* CTA button with scale animation */}
                    <div
                        className={getAnimClass(
                            0,
                            "animate-fade-in-scale",
                            800,
                        )}>
                        <button className="pointer-events-auto glass px-10 py-5 rounded-full text-lg font-semibold text-primary hover:bg-primary hover:text-brand-black transition-all duration-500 glow-primary hover:scale-110 active:scale-95">
                            {t("hero.cta")}
                        </button>
                    </div>
                </div>
            </div>

            {/* About Section Overlay */}
            <div
                className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
                style={{ opacity: getSectionOpacity(1) }}>
                <div className="text-center max-w-5xl px-6">
                    {/* Title with slide from left */}
                    <h2
                        className={`text-4xl md:text-5xl lg:text-7xl font-bold mb-4 text-gradient-secondary ${getAnimClass(1, "animate-slide-in-left")}`}>
                        {t("about.title")}
                    </h2>

                    {/* Subtitle with fade up */}
                    <p
                        className={`text-lg md:text-xl text-brand-white/80 mb-8 ${getAnimClass(1, "animate-fade-in-up", 200)}`}>
                        {t("about.subtitle")}
                    </p>

                    {/* Description with blur in */}
                    <p
                        className={`text-base md:text-lg text-brand-white/60 max-w-3xl mx-auto mb-12 ${getAnimClass(1, "animate-blur-in", 400)}`}>
                        {t("about.description")}
                    </p>

                    {/* Stats with staggered animations */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                        {[
                            { value: "9+", label: t("about.stats.years") },
                            { value: "50+", label: t("about.stats.partners") },
                            { value: "100+", label: t("about.stats.products") },
                            {
                                value: "1000+",
                                label: t("about.stats.customers"),
                            },
                        ].map((stat, i) => (
                            <div
                                key={i}
                                className={`glass rounded-xl p-4 md:p-6 hover:scale-105 transition-transform duration-300 ${getAnimClass(1, "animate-fade-in-scale", 500 + i * 150)}`}>
                                <div className="text-3xl md:text-5xl font-bold text-primary mb-2 animate-glow-pulse">
                                    {stat.value}
                                </div>
                                <div className="text-sm md:text-base text-brand-white/60">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Services Section Overlay */}
            <div
                className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
                style={{ opacity: getSectionOpacity(2) }}>
                <div className="text-center max-w-6xl px-6">
                    {/* Title with slide from right */}
                    <h2
                        className={`text-4xl md:text-5xl lg:text-7xl font-bold mb-4 text-gradient-primary ${getAnimClass(2, "animate-slide-in-right")}`}>
                        {t("services.title")}
                    </h2>

                    {/* Subtitle */}
                    <p
                        className={`text-lg md:text-xl text-brand-white/80 mb-12 ${getAnimClass(2, "animate-fade-in-up", 200)}`}>
                        {t("services.subtitle")}
                    </p>

                    {/* Service cards with staggered entrance */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {[
                            { key: "import", color: "primary", icon: "📦" },
                            { key: "export", color: "secondary", icon: "🚢" },
                            {
                                key: "distribution",
                                color: "secondary",
                                icon: "🚚",
                            },
                            { key: "consulting", color: "primary", icon: "💼" },
                        ].map((service, i) => (
                            <div
                                key={i}
                                className={`glass rounded-xl p-6 text-left hover:scale-105 hover:-translate-y-2 transition-all duration-500 pointer-events-auto cursor-pointer group ${getAnimClass(2, i % 2 === 0 ? "animate-slide-in-left" : "animate-slide-in-right", 400 + i * 150)}`}>
                                <div
                                    className={`w-14 h-14 rounded-xl bg-linear-to-br from-${service.color} to-${service.color}/50 flex items-center justify-center mb-4 text-2xl group-hover:scale-110 transition-transform`}>
                                    {service.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-brand-white mb-3 group-hover:text-primary transition-colors">
                                    {t(`services.${service.key}.title`)}
                                </h3>
                                <p className="text-sm text-brand-white/60 group-hover:text-brand-white/80 transition-colors">
                                    {t(`services.${service.key}.description`)}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Contact Section Overlay */}
            <div
                className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none"
                style={{ opacity: getSectionOpacity(3) }}>
                <div className="max-w-5xl w-full px-6">
                    <div className="text-center mb-12">
                        {/* Title with blur in */}
                        <h2
                            className={`text-4xl md:text-5xl lg:text-7xl font-bold mb-4 text-gradient-secondary ${getAnimClass(3, "animate-blur-in")}`}>
                            {t("contact.title")}
                        </h2>
                        <p
                            className={`text-lg md:text-xl text-brand-white/80 ${getAnimClass(3, "animate-fade-in-up", 200)}`}>
                            {t("contact.subtitle")}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Contact Form with slide from left */}
                        <div
                            className={`glass rounded-2xl p-6 md:p-8 pointer-events-auto ${getAnimClass(3, "animate-slide-in-left", 400)}`}>
                            <form className="space-y-5">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder={t("contact.form.name")}
                                        className="w-full bg-brand-black/50 border border-brand-white/10 rounded-xl px-5 py-4 text-brand-white placeholder:text-brand-white/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <input
                                        type="email"
                                        placeholder={t("contact.form.email")}
                                        className="w-full bg-brand-black/50 border border-brand-white/10 rounded-xl px-5 py-4 text-brand-white placeholder:text-brand-white/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"
                                    />
                                </div>
                                <div>
                                    <textarea
                                        rows={4}
                                        placeholder={t("contact.form.message")}
                                        className="w-full bg-brand-black/50 border border-brand-white/10 rounded-xl px-5 py-4 text-brand-white placeholder:text-brand-white/40 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-linear-to-r from-primary to-primary-light text-brand-black font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]">
                                    {t("contact.form.submit")}
                                </button>
                            </form>
                        </div>

                        {/* Contact Info with slide from right */}
                        <div
                            className={`space-y-4 ${getAnimClass(3, "animate-slide-in-right", 600)}`}>
                            {[
                                {
                                    icon: "📍",
                                    text: t("contact.info.address"),
                                    label: "Location",
                                },
                                {
                                    icon: "📞",
                                    text: t("contact.info.phone"),
                                    label: "Phone",
                                },
                                {
                                    icon: "✉️",
                                    text: t("contact.info.email"),
                                    label: "Email",
                                },
                            ].map((info, i) => (
                                <div
                                    key={i}
                                    className="glass rounded-xl p-5 flex items-center gap-5 pointer-events-auto hover:scale-[1.02] hover:border-primary/30 transition-all duration-300 cursor-pointer group">
                                    <div className="text-3xl group-hover:scale-125 transition-transform duration-300">
                                        {info.icon}
                                    </div>
                                    <div>
                                        <div className="text-xs text-brand-white/40 uppercase tracking-wider mb-1">
                                            {info.label}
                                        </div>
                                        <div className="text-brand-white/90 group-hover:text-primary transition-colors">
                                            {info.text}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Scroll hint to footer */}
                            <div className="pt-6 text-center">
                                <p className="text-brand-white/40 text-sm animate-pulse">
                                    ↓ Scroll for more ↓
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
