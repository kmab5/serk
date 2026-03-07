"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

export default function Footer() {
    const t = useTranslations();

    const currentYear = new Date().getFullYear();

    const quickLinks = [
        { key: "home", href: "#home" },
        { key: "about", href: "#about" },
        { key: "services", href: "#services" },
        { key: "contact", href: "#contact" },
    ];

    const services = [
        { key: "import" },
        { key: "export" },
        { key: "distribution" },
        { key: "consulting" },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="footer-section relative bg-brand-black border-t border-brand-white/10">
            {/* Gradient overlay at top */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-linear-to-b from-transparent to-brand-black pointer-events-none -translate-y-full" />

            <div className="max-w-7xl mx-auto px-6 py-16">
                {/* Main footer content */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-6">
                            <Image
                                src="/logo-icon.svg"
                                alt="Serk"
                                width={48}
                                height={48}
                                className="w-12 h-12"
                            />
                            <Image
                                src="/logo-light.svg"
                                alt="Serk Trading"
                                width={120}
                                height={40}
                                className="h-10 w-auto"
                            />
                        </div>
                        <p className="text-brand-white/60 text-sm leading-relaxed mb-6">
                            {t("about.description").slice(0, 150)}...
                        </p>
                        {/* Social links placeholder */}
                        <div className="flex gap-4">
                            {["LinkedIn", "Twitter", "Facebook"].map(
                                (social) => (
                                    <a
                                        key={social}
                                        href="#"
                                        className="w-10 h-10 rounded-full glass flex items-center justify-center text-brand-white/60 hover:text-primary hover:border-primary/50 transition-all"
                                        aria-label={social}>
                                        <span className="text-xs">
                                            {social[0]}
                                        </span>
                                    </a>
                                ),
                            )}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold text-brand-white mb-6">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.key}>
                                    <a
                                        href={link.href}
                                        className="text-brand-white/60 hover:text-primary transition-colors text-sm"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            const element =
                                                document.querySelector(
                                                    link.href,
                                                );
                                            element?.scrollIntoView({
                                                behavior: "smooth",
                                            });
                                        }}>
                                        {t(`nav.${link.key}`)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-lg font-semibold text-brand-white mb-6">
                            {t("services.title")}
                        </h4>
                        <ul className="space-y-3">
                            {services.map((service) => (
                                <li key={service.key}>
                                    <span className="text-brand-white/60 text-sm">
                                        {t(`services.${service.key}.title`)}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold text-brand-white mb-6">
                            {t("contact.title")}
                        </h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <span className="text-primary">📍</span>
                                <span className="text-brand-white/60 text-sm">
                                    {t("contact.info.address")}
                                </span>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">📞</span>
                                <a
                                    href={`tel:${t("contact.info.phone")}`}
                                    className="text-brand-white/60 hover:text-primary transition-colors text-sm">
                                    {t("contact.info.phone")}
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <span className="text-primary">✉️</span>
                                <a
                                    href={`mailto:${t("contact.info.email")}`}
                                    className="text-brand-white/60 hover:text-primary transition-colors text-sm">
                                    {t("contact.info.email")}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-brand-white/10 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Copyright */}
                        <p className="text-brand-white/40 text-sm text-center md:text-left">
                            © {currentYear} Serk General Trading PLC.{" "}
                            {t("footer.tagline")}
                        </p>

                        {/* Back to top */}
                        <button
                            onClick={scrollToTop}
                            className="group flex items-center gap-2 text-brand-white/40 hover:text-primary transition-colors text-sm">
                            <span>Back to top</span>
                            <span className="group-hover:-translate-y-1 transition-transform">
                                ↑
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom accent line */}
            <div className="h-1 bg-linear-to-r from-primary via-secondary to-primary" />
        </footer>
    );
}
