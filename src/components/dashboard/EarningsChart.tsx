"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function EarningsChart() {
    const options: ApexOptions = {
        chart: {
            type: "bar",
            toolbar: { show: false },
            fontFamily: "'DM Sans', sans-serif",
        },
        colors: ["#5D87FF", "#EAEFF4"],
        plotOptions: {
            bar: {
                borderRadius: 4,
                columnWidth: "60%",
                distributed: true,
            },
        },
        dataLabels: { enabled: false },
        legend: { show: false },
        grid: { show: false },
        xaxis: {
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { show: false },
        },
        yaxis: { show: false },
        tooltip: { theme: "dark" },
    };

    const series = [
        {
            name: "Earnings",
            data: [20, 40, 30, 60, 40, 70, 50, 20], // Last bars active
        },
    ];

    return <Chart options={options} series={series} type="bar" height={100} width={"100%"} />;
}
