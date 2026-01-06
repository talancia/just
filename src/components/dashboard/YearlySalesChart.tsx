"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

export function YearlySalesChart() {
    const options: ApexOptions = {
        chart: {
            type: "donut",
            fontFamily: "'DM Sans', sans-serif",
            toolbar: { show: false },
        },
        colors: ["#5D87FF", "#ECF2FF"], // Primary Blue and Lightest Blue
        plotOptions: {
            pie: {
                donut: {
                    size: "75%",
                    labels: { show: false },
                },
            },
        },
        dataLabels: { enabled: false },
        stroke: { show: false },
        legend: { show: false },
        tooltip: { enabled: false },
    };

    const series = [25, 75]; // 25% completed roughly shown in image

    return <Chart options={options} series={series} type="donut" height={100} width={100} />;
}
