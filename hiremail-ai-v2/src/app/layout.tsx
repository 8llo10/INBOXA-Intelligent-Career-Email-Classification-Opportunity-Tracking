import "./globals.css";
import type { Metadata } from "next";
import BackgroundVideo from "@/components/BackgroundVideo";

export const metadata: Metadata = {
    title: {
        default: "HireMail AI",
        template: "%s | HireMail AI",
    },

    description:
        "Your professional inbox for discovering, organizing, and tracking career opportunities from Gmail.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ar" dir="rtl">
            <body>
                {/* ============================= */}
                {/* GLOBAL VIDEO BACKGROUND */}
                {/* ============================= */}

                <div className="site-background" aria-hidden="true">

                    <BackgroundVideo />

                    {/* الغباش فوق الفيديو */}
                    <div className="background-blur" />

                    {/* طبقة شفافة لراحة القراءة */}
                    <div className="background-overlay" />
                </div>

                {/* ============================= */}
                {/* WEBSITE */}
                {/* ============================= */}

                <div className="site-content">
                    {children}
                </div>
            </body>
        </html>
    );
}