"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { useState } from "react";
import Image from "next/image";

export default function Navigation() {
    const t = useTranslations("nav");
    const locale = useLocale();
    const pathname = usePathname();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { key: "home", href: "#home" },
        { key: "about", href: "#about" },
        { key: "services", href: "#services" },
        { key: "contact", href: "#contact" },
    ];

    const switchLocale = locale === "en" ? "am" : "en";
    const switchLabel = locale === "en" ? "አማ" : "EN";

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setIsMenuOpen(false);
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <button
                        onClick={() => scrollToSection("#home")}
                        className="flex items-center gap-2 group">
                        <Image
                            src="/logo-light.svg"
                            alt="Serk Trading"
                            width={120}
                            height={40}
                            className="h-8 md:h-10 w-auto group-hover:scale-105 transition-transform"
                            priority
                        />
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => scrollToSection(item.href)}
                                className="text-brand-white/80 hover:text-primary transition-colors duration-300 relative group">
                                {t(item.key)}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                            </button>
                        ))}
                    </div>

                    {/* Language Switch & Mobile Menu */}
                    <div className="flex items-center gap-4">
                        {/* Language Toggle */}
                        <Link
                            href={pathname}
                            locale={switchLocale}
                            className="glass px-4 py-2 rounded-full text-sm font-medium text-brand-white hover:text-primary transition-colors">
                            {switchLabel}
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden flex flex-col gap-1.5 p-2"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu">
                            <span
                                className={`w-6 h-0.5 bg-brand-white transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}
                            />
                            <span
                                className={`w-6 h-0.5 bg-brand-white transition-all ${isMenuOpen ? "opacity-0" : ""}`}
                            />
                            <span
                                className={`w-6 h-0.5 bg-brand-white transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}
                            />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div
                    className={`md:hidden mt-2 glass rounded-2xl overflow-hidden transition-all duration-300 ${isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"}`}>
                    <div className="p-4 flex flex-col gap-4">
                        {navItems.map((item) => (
                            <button
                                key={item.key}
                                onClick={() => scrollToSection(item.href)}
                                className="text-brand-white/80 hover:text-primary transition-colors text-left py-2">
                                {t(item.key)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
}
