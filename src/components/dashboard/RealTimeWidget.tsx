"use client";

import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import { useRealTimeData } from "@/hooks/useRealTimeData";

export function RealTimeWidget() {
    const { data, status } = useRealTimeData();

    const metrics = [
        {
            label: "Active Users",
            value: data.activeUsers,
            trend: "+12%",
            isPositive: true,
            color: "from-blue-500 to-cyan-400",
        },
        {
            label: "Revenue",
            value: `$${data.revenue.toLocaleString()}`,
            trend: "+8.4%",
            isPositive: true,
            color: "from-purple-500 to-pink-500",
        },
        {
            label: "Server Load",
            value: `${data.serverLoad}%`,
            trend: "-2%",
            isPositive: true,
            color: "from-amber-500 to-orange-400",
        },
        {
            label: "Transactions",
            value: data.transactions,
            trend: "+5%",
            isPositive: true,
            color: "from-emerald-500 to-teal-400",
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                    <Activity className="h-5 w-5 text-[var(--primary)]" />
                    Real-Time Overview
                </h2>
                <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${status === 'connected' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
                    <span className="text-sm text-gray-400 capitalize">{status}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {metrics.map((metric, idx) => (
                    <div key={idx} className="bg-[var(--background)] p-6 rounded-xl shadow-sm border border-[#3a455b] relative overflow-hidden group hover:border-[var(--primary)] transition-colors">
                        {/* Spike Style: Icon Top Right */}
                        <div className={`absolute top-6 right-6 h-12 w-12 rounded-full bg-gradient-to-br ${metric.color} opacity-20 flex items-center justify-center text-white`}>
                            {/* Icon placeholder since we map dynamically */}
                            <Activity className="h-6 w-6 text-white opacity-80" />
                        </div>

                        <div className="relative z-10">
                            <p className="text-gray-400 text-sm font-medium">{metric.label}</p>
                            <h3 className="text-3xl font-bold text-white mt-4">{metric.value}</h3>

                            <div className="flex items-center mt-2 space-x-2">
                                <span className={`text-xs font-bold ${metric.isPositive ? 'text-green-400' : 'text-red-400'}`}>
                                    {metric.trend}
                                </span>
                                <span className="text-xs text-gray-500">since last week</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
