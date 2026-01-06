"use client";

import {
    IconSearch,
    IconFilter,
    IconEye,
    IconEdit,
    IconFlag,
    IconGhost,
    IconBriefcase,
    IconAlertTriangle,
    IconCheck
} from "@tabler/icons-react";
import { useState } from "react";

// Mock Data
const MOCK_JOBS = [
    { id: 101, title: "E-commerce Website Redesign", client: "Tech Solutions Inc.", budget: "$5,000", posted: "2 hours ago", status: "Active", proposals: 12, flags: 0 },
    { id: 102, title: "Logo Design for Startup", client: "Fresh Fruits Ltd.", budget: "$500", posted: "5 hours ago", status: "Active", proposals: 45, flags: 0 },
    { id: 103, title: "Telegram Bot Development", client: "Crypto King", budget: "$10,000", posted: "1 day ago", status: "Flagged", proposals: 2, flags: 5 },
    { id: 104, title: "SEO Optimization", client: "Marketing Pro", budget: "$1,200", posted: "2 days ago", status: "Shadow Banned", proposals: 0, flags: 12 },
    { id: 105, title: "Mobile App MVP", client: "Startup X", budget: "$15,000", posted: "3 days ago", status: "Completed", proposals: 8, flags: 0 },
];

export default function JobsPage() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">Jobs & Projects</h1>
                    <p className="text-[var(--color-muted)]">Review user posted jobs and moderation queue.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors">
                        <IconAlertTriangle size={18} /> High Risk (5)
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase">Active Jobs</div>
                    <div className="text-2xl font-bold text-[var(--color-text)]">1,204</div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase">Proposals Sent</div>
                    <div className="text-2xl font-bold text-[var(--color-text)]">8,530</div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase">Flagged / Reported</div>
                    <div className="text-2xl font-bold text-red-500">23</div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase">Shadow Banned</div>
                    <div className="text-2xl font-bold text-gray-500">14</div>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-[var(--color-card)] rounded-lg border border-[var(--color-bord)] shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-[var(--color-bord)] flex gap-4">
                    <div className="relative flex-1">
                        <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search jobs by title, description or ID..."
                            className="w-full pl-10 pr-4 py-2 bg-[var(--color-bg)] border border-[var(--color-bord)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-[var(--color-bord)] rounded-lg hover:bg-[var(--color-bg)]">
                        <IconFilter size={18} /> Filter
                    </button>
                </div>

                <table className="w-full text-left">
                    <thead className="bg-[var(--color-bg)] border-b border-[var(--color-bord)] text-[var(--color-muted)] text-xs font-bold uppercase">
                        <tr>
                            <th className="px-6 py-4">Job Details</th>
                            <th className="px-6 py-4">Client</th>
                            <th className="px-6 py-4">Budget</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-bord)]">
                        {MOCK_JOBS.map(job => (
                            <tr key={job.id} className={`hover:bg-[var(--color-bg)] transition-colors group ${job.status === 'Shadow Banned' ? 'opacity-60 bg-gray-50' : ''}`}>
                                <td className="px-6 py-4">
                                    <h4 className="font-bold text-[var(--color-text)] flex items-center gap-2">
                                        {job.title}
                                        {job.flags > 0 && <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded flex items-center gap-1"><IconFlag size={12} /> {job.flags}</span>}
                                    </h4>
                                    <p className="text-xs text-[var(--color-muted)]">Posted {job.posted} • {job.proposals} proposals</p>
                                </td>
                                <td className="px-6 py-4 text-sm font-medium text-[var(--color-text)]">
                                    {job.client}
                                </td>
                                <td className="px-6 py-4 text-sm font-bold text-[var(--color-text)]">
                                    {job.budget}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${job.status === 'Active' ? 'bg-green-100 text-green-700' :
                                            job.status === 'Flagged' ? 'bg-orange-100 text-orange-700' :
                                                job.status === 'Shadow Banned' ? 'bg-gray-200 text-gray-700' :
                                                    'bg-blue-100 text-blue-700'
                                        }`}>
                                        {job.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-md" title="View Job">
                                            <IconEye size={18} />
                                        </button>
                                        <button className="p-2 hover:bg-gray-100 text-[var(--color-text)] rounded-md" title="Edit Job">
                                            <IconEdit size={18} />
                                        </button>
                                        <button className="p-2 hover:bg-gray-900 hover:text-white text-gray-600 rounded-md" title="Shadow Ban (Hide from users)">
                                            <IconGhost size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
