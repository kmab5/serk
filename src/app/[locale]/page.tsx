"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Suspense, useState, useEffect } from "react";
import LoadingScreen from "@/components/ui/LoadingScreen";
import Navigation from "@/components/ui/Navigation";
import ScrollIndicator from "@/components/ui/ScrollIndicator";
import SectionOverlays from "@/components/ui/SectionOverlays";
import Footer from "@/components/ui/Footer";

// Dynamically import the 3D scene with no SSR
const Scene3D = dynamic(() => import("@/components/Scene3D"), {
    ssr: false,
    loading: () => null,
});

export default function HomePage() {
    const t = useTranslations();
    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);
    const [isMobile, setIsMobile] = useState(false);
    const [showFooter, setShowFooter] = useState(false);

    useEffect(() => {
        // Check if mobile
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);

        // Simulate loading progress
        const interval = setInterval(() => {
            setLoadProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsLoading(false), 500);
                    return 100;
                }
                return prev + Math.random() * 15;
            });
        }, 100);

        // Track scroll to show footer
        const handleScroll = () => {
            const scrollHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgress =
                scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
            setShowFooter(scrollProgress > 0.85);
        };
        window.addEventListener("scroll", handleScroll);

        return () => {
            clearInterval(interval);
            window.removeEventListener("resize", checkMobile);
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <main className="relative">
            {/* Loading Screen */}
            <LoadingScreen
                isLoading={isLoading}
                progress={Math.min(loadProgress, 100)}
            />

            {/* Navigation */}
            <Navigation />

            {/* 3D Scene - Fixed background (desktop only) */}
            {!isMobile && (
                <div className="scene-container">
                    <Suspense fallback={null}>
                        <Scene3D />
                    </Suspense>
                </div>
            )}

            {/* Mobile fallback gradient background */}
            {isMobile && (
                <div className="fixed inset-0 bg-linear-to-b from-brand-black via-brand-black to-secondary/20 z-0" />
            )}

            {/* Section content overlays */}
            <SectionOverlays />

            {/* Scroll container for triggering animations */}
            <div className="relative z-10 pointer-events-none">
                {/* Hero Section Spacer */}
                <section id="home" className="h-screen" />

                {/* About Section Spacer */}
                <section id="about" className="h-screen" />

                {/* Services Section Spacer */}
                <section id="services" className="h-screen" />

                {/* Contact Section Spacer */}
                <section id="contact" className="h-screen" />

                {/* Extra space for footer transition */}
                <div className="h-[50vh]" />
            </div>

            {/* Traditional scroll footer - appears after 3D journey */}
            <div
                className={`relative z-50 pointer-events-auto transition-opacity duration-500 ${showFooter ? "opacity-100" : "opacity-0"}`}>
                <Footer />
            </div>

            {/* Scroll Indicator - hide when footer shows */}
            <div
                className={`transition-opacity duration-300 ${showFooter ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
                <ScrollIndicator />
            </div>
        </main>
    );
}
