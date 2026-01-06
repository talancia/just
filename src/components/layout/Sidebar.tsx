"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    IconLayoutDashboard,
    IconUsers,
    IconChartBar,
    IconSettings,
    IconLogin,
    IconUserPlus,
    IconBriefcase,
    IconBuildingStore,
    IconUserCheck,
    IconTags,
    IconStar,
    IconCurrencyDollar,
    IconCashBanknote,
    IconRotate2,
    IconHeadset,
    IconBell,
    IconChartPie,
    IconGift,
    IconTicket
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
    isOpen: boolean;
    isMobile: boolean;
    onClose: () => void;
}

const menuItems = [
    { header: "HOME" },
    { icon: IconLayoutDashboard, label: "Dashboard", href: "/" },

    { header: "UTILITIES" },
    { icon: IconUsers, label: "Contacts", href: "/contacts" },
    { icon: IconUsers, label: "Manage Users", href: "/users" },

    { header: "USER MANAGEMENT" },
    { icon: IconBriefcase, label: "Freelancers", href: "/users/freelancers" },
    { icon: IconBuildingStore, label: "Clients", href: "/users/clients" },
    { icon: IconUserCheck, label: "Verification", href: "/users/verification" },

    { header: "CONTENT" },
    { icon: IconBriefcase, label: "Jobs/Projects", href: "/content/jobs" },
    { icon: IconTags, label: "Categories", href: "/content/categories" },
    { icon: IconStar, label: "Reviews", href: "/content/reviews" },

    { header: "FINANCIALS" },
    { icon: IconCurrencyDollar, label: "Transactions", href: "/financials/transactions" },
    { icon: IconCashBanknote, label: "Payouts", href: "/financials/payouts" },
    { icon: IconRotate2, label: "Refunds", href: "/financials/refunds" },

    { header: "ANALYTICS" },
    { icon: IconChartBar, label: "Analytics", href: "/analytics" },
    { icon: IconChartPie, label: "Adv. Analytics", href: "/analytics/advanced" },

    { header: "COMMUNICATIONS" },
    { icon: IconHeadset, label: "Support", href: "/communications/support" },
    { icon: IconBell, label: "Alerts", href: "/communications/alerts" },

    { header: "TOOLS" },
    { icon: IconGift, label: "Platform Credit", href: "/tools/credits" },
    { icon: IconTicket, label: "Promo Codes", href: "/tools/coupons" },

    { header: "AUTH" },
    { icon: IconLogin, label: "Login", href: "/auth/login" },
    { icon: IconUserPlus, label: "Register", href: "/auth/register" },

    { header: "SETTINGS" },
    { icon: IconSettings, label: "Settings", href: "/settings" },
];

export function Sidebar({ isOpen, isMobile, onClose }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={cn(
                "fixed top-0 left-0 z-50 h-full bg-[var(--color-card)] border-r border-[var(--color-bord)] transition-all duration-300 ease-in-out sidebar-scroll",
                isOpen ? "w-64 translate-x-0" : isMobile ? "-translate-x-full w-64" : "w-20 translate-x-0"
            )}
        >
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 h-16 border-b border-[var(--color-bord)]">
                <div className="h-8 w-8 bg-[var(--color-primary)] rounded-full flex items-center justify-center text-white font-bold text-xl">A</div>
                <span className={cn("font-bold text-xl tracking-tight whitespace-nowrap overflow-hidden transition-all", !isOpen && !isMobile && "w-0 opacity-0")}>
                    Admin Panel
                </span>
            </div>

            {/* Menu */}
            <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-64px)]">
                {menuItems.map((item, idx) => {
                    if (item.header) {
                        return (
                            <div key={idx} className={cn("mt-4 mb-2 px-4 text-xs font-bold text-[var(--color-muted)] transition-opacity", !isOpen && !isMobile && "opacity-0")}>
                                {item.header}
                            </div>
                        );
                    }

                    if (!item.icon) return null; // Safety guard
                    const Icon = item.icon;

                    const isActive = item.href ? pathname === item.href : false;

                    return (
                        <Link
                            key={idx}
                            href={item.href || "#"}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 group relative",
                                isActive
                                    ? "bg-[var(--color-primary)] text-white shadow-md shadow-blue-500/20"
                                    : "text-[var(--color-text)] hover:bg-[var(--color-bg)] hover:text-[var(--color-primary)]"
                            )}
                            title={!isOpen ? item.label : ""}
                        >
                            <Icon className={cn("min-w-[20px] h-5 w-5", !isOpen && !isMobile && "mx-auto")} stroke={1.5} />
                            <span className={cn("text-sm font-medium whitespace-nowrap overflow-hidden transition-all", !isOpen && !isMobile && "w-0 opacity-0 absolute")}>
                                {item.label}
                            </span>

                            {/* Collapsed Tooltip (Simple CSS based) */}
                            {!isOpen && !isMobile && (
                                <div className="absolute left-16 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-50 pointer-events-none whitespace-nowrap">
                                    {item.label}
                                </div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Mobile Overlay */}
            {isMobile && isOpen && (
                <div className="fixed inset-0 bg-black/50 z-[-1]" onClick={onClose} />
            )}
        </aside>
    );
}
