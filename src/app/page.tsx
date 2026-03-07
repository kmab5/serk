"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RootPage() {
    const router = useRouter();

    useEffect(() => {
        // Client-side redirect to default locale
        router.replace("/en");
    }, [router]);

    // Show a brief loading state while redirecting
    return (
        <div className="fixed inset-0 bg-brand-black flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-gradient-primary">
                    ሰርክ
                </h1>
                <p className="text-brand-white/50 mt-4">Redirecting...</p>
            </div>
        </div>
    );
}
