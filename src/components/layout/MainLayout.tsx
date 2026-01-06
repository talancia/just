"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { ThemeProvider } from "next-themes";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const [isMobile, setIsMobile] = useState(false);

    // Hydration fix for window check
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsMobile(true);
                setSidebarOpen(false);
            } else {
                setIsMobile(false);
                setSidebarOpen(true);
            }
        };

        handleResize(); // Init
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (!mounted) return <div className="min-h-screen bg-[var(--color-bg)]" />;

    return (
        <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false}>
            <div className={`min-h-screen bg-[var(--color-bg)] flex transition-colors duration-300 ${!isSidebarOpen && !isMobile ? "collapsed" : ""}`}>
                {/* Sidebar */}
                <Sidebar
                    isOpen={isSidebarOpen}
                    isMobile={isMobile}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Content Wrapper */}
                <div
                    className={`flex-1 flex flex-col min-h-screen transition-all duration-300 ease-in-out ${isSidebarOpen && !isMobile ? "ml-64" : isMobile ? "ml-0" : "ml-20"
                        }`}
                >
                    <Header toggleSidebar={() => setSidebarOpen(!isSidebarOpen)} />

                    <main className="flex-1 p-6 pt-24 overflow-auto">
                        {children}
                    </main>
                </div>
            </div>
        </ThemeProvider>
    );
}
