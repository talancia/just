import { useState, useEffect } from "react";

export interface RealTimeData {
    activeUsers: number;
    revenue: number;
    serverLoad: number;
    transactions: number;
}

export function useRealTimeData() {
    const [data, setData] = useState<RealTimeData>({
        activeUsers: 1204,
        revenue: 45200,
        serverLoad: 42,
        transactions: 340,
    });
    const [status, setStatus] = useState<"connected" | "disconnected">("connected");

    useEffect(() => {
        // Simulate WebSocket Connection
        const interval = setInterval(() => {
            setData((prev) => ({
                activeUsers: prev.activeUsers + Math.floor(Math.random() * 10) - 5,
                revenue: prev.revenue + Math.floor(Math.random() * 50),
                serverLoad: Math.min(100, Math.max(0, prev.serverLoad + Math.floor(Math.random() * 6) - 3)),
                transactions: prev.transactions + 1,
            }));
        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return { data, status };
}
