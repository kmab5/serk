import type { Metadata, Viewport } from "next";
import { Montserrat, Geist_Mono } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
    variable: "--font-montserrat",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#2a3032",
};

export const metadata: Metadata = {
    title: "Serk General Trading PLC | ሰርክ ጄኔራል ትሬዲንግ",
    description:
        "Your trusted partner in global trade - Import, Export & Distribution. Connecting Ethiopia to the world with quality products and reliable service.",
    keywords: [
        "trading",
        "import",
        "export",
        "Ethiopia",
        "Addis Ababa",
        "general trading",
        "distribution",
        "ንግድ",
        "ኢትዮጵያ",
    ],
    authors: [{ name: "Serk General Trading PLC" }],
    creator: "Serk General Trading PLC",
    publisher: "Serk General Trading PLC",
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_US",
        alternateLocale: "am_ET",
        siteName: "Serk General Trading PLC",
        title: "Serk General Trading PLC | ሰርክ ጄኔራል ትሬዲንግ",
        description:
            "Your trusted partner in global trade - Import, Export & Distribution. Connecting Ethiopia to the world.",
    },
    twitter: {
        card: "summary_large_image",
        title: "Serk General Trading PLC | ሰርክ ጄኔራል ትሬዲንግ",
        description:
            "Your trusted partner in global trade - Import, Export & Distribution.",
    },
    icons: {
        icon: "/favicon.ico",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${montserrat.variable} ${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    );
}
