"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";

interface LoadingScreenProps {
    isLoading: boolean;
    progress: number;
}

export default function LoadingScreen({
    isLoading,
    progress,
}: LoadingScreenProps) {
    const t = useTranslations("loading");

    return (
        <div
            className={`loading-screen ${!isLoading ? "fade-out" : ""}`}
            aria-hidden={!isLoading}>
            <div className="flex flex-col items-center gap-8">
                {/* Logo */}
                <div className="relative flex flex-col items-center">
                    <Image
                        src="/logo-icon.svg"
                        alt="Serk"
                        width={80}
                        height={80}
                        className="w-16 md:w-20 h-auto mb-4"
                        priority
                    />
                    <Image
                        src="/logo-light.svg"
                        alt="Serk Trading"
                        width={200}
                        height={60}
                        className="h-12 md:h-16 w-auto"
                        priority
                    />
                </div>

                {/* Progress bar */}
                <div className="w-64 md:w-80">
                    <div className="h-1 bg-brand-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300 ease-out rounded-full"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-brand-white/50 text-sm mt-3 text-center">
                        {t("text")} {Math.round(progress)}%
                    </p>
                </div>

                {/* Animated dots */}
                <div className="flex gap-2">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="w-2 h-2 rounded-full bg-primary animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
