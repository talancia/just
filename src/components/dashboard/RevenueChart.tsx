"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

// Dynamic import for client-side rendering
const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function RevenueChart() {
    const options: ApexOptions = {
        chart: {
            type: "area",
            toolbar: { show: false },
            fontFamily: "'DM Sans', sans-serif",
        },
        colors: ["#5D87FF", "#49BEFF"],
        fill: {
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.4,
                opacityTo: 0.05,
                stops: [0, 100],
            },
        },
        dataLabels: { enabled: false },
        stroke: {
            curve: "smooth",
            width: 3,
        },
        xaxis: {
            categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
            labels: {
                style: { colors: "#7C8FAC", fontSize: "12px" },
            },
            axisBorder: { show: false },
            axisTicks: { show: false },
        },
        yaxis: {
            labels: {
                style: { colors: "#7C8FAC", fontSize: "12px", fontFamily: "inherit" },
            },
        },
        grid: {
            borderColor: "rgba(0,0,0,0.05)",
            strokeDashArray: 4,
            yaxis: { lines: { show: true } },
        },
        tooltip: { theme: "dark" },
        legend: { show: false },
    };

    const series = [
        {
            name: "Earnings",
            data: [60, 80, 65, 95, 75, 100, 85, 110], // Blue line
        },
        {
            name: "Expense",
            data: [40, 60, 70, 60, 90, 80, 65, 85], // Light Blue line
        },
    ];

    return <Chart options={options} series={series} type="area" height={350} />;
}
