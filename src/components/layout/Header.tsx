"use client";

import { IconMenu2, IconBell, IconSearch, IconSun, IconMoon, IconUser } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

interface HeaderProps {
    toggleSidebar: () => void;
}

export function Header({ toggleSidebar }: HeaderProps) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    return (
        <header className="fixed top-0 right-0 z-40 flex items-center justify-between px-6 py-3 bg-[var(--color-card)] border-b border-[var(--color-bord)] transition-all duration-300 w-full lg:w-[calc(100%-256px)] [.collapsed_&]:lg:w-[calc(100%-80px)]">

            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="p-2 rounded-full hover:bg-[var(--color-bg)] text-[var(--color-text)]">
                    <IconMenu2 size={24} />
                </button>
                <button className="hidden sm:flex text-[var(--color-muted)] hover:text-[var(--color-primary)]">
                    <IconSearch size={24} />
                </button>
            </div>

            <div className="flex items-center gap-4">
                {mounted && (
                    <button
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                        className="p-2 rounded-full hover:bg-[var(--color-bg)] text-[var(--color-text)] animate-in fade-in"
                    >
                        {theme === 'dark' ? <IconSun size={24} /> : <IconMoon size={24} />}
                    </button>
                )}

                <button className="relative p-2 rounded-full hover:bg-[var(--color-bg)] text-[var(--color-text)]">
                    <IconBell size={24} />
                    <span className="absolute top-2 right-2 h-2 w-2 bg-blue-500 rounded-full animate-pulse"></span>
                </button>

                <button className="flex items-center gap-3 p-1 rounded-full hover:bg-[var(--color-bg)]">
                    <div className="h-9 w-9 bg-[var(--color-primary)] rounded-full flex items-center justify-center text-white font-bold">
                        <IconUser size={20} />
                    </div>
                </button>
            </div>
        </header>
    );
}
