"use client";

import {
    IconSearch,
    IconFilter,
    IconDotsVertical,
    IconCheck,
    IconBan,
    IconEye,
    IconLogin,
    IconBriefcase
} from "@tabler/icons-react";
import { useState } from "react";

// Mock Data
const MOCK_FREELANCERS = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Full Stack Dev", status: "Verified", earnings: "$12,450", joinDate: "Jan 12, 2024", avatar: "AJ" },
    { id: 2, name: "Bob Smith", email: "bob@design.co", role: "UI/UX Designer", status: "Pending", earnings: "$4,200", joinDate: "Feb 03, 2024", avatar: "BS" },
    { id: 3, name: "Charlie Brown", email: "charlie@web.io", role: "Frontend Dev", status: "Suspended", earnings: "$8,900", joinDate: "Mar 15, 2024", avatar: "CB" },
    { id: 4, name: "Diana Prince", email: "diana@wonder.net", role: "Mobile Dev", status: "Verified", earnings: "$25,100", joinDate: "Apr 01, 2024", avatar: "DP" },
    { id: 5, name: "Evan Wright", email: "evan@write.com", role: "Copywriter", status: "Active", earnings: "$1,500", joinDate: "May 20, 2024", avatar: "EW" },
];

export default function FreelancersPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredUsers = MOCK_FREELANCERS.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header & Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">Freelancers</h1>
                    <p className="text-[var(--color-muted)]">Manage, verify, and monitor freelancer accounts.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
                        <IconCheck size={18} /> Verify All
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)] shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[var(--color-muted)] text-sm font-bold uppercase">Total Freelancers</p>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mt-1">1,245</h3>
                        </div>
                        <div className="p-2 bg-blue-100/50 text-blue-600 rounded-lg">
                            <IconBriefcase size={20} />
                        </div>
                    </div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)] shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[var(--color-muted)] text-sm font-bold uppercase">Pending Verification</p>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mt-1">45</h3>
                        </div>
                        <div className="p-2 bg-yellow-100/50 text-yellow-600 rounded-lg">
                            <IconCheck size={20} />
                        </div>
                    </div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)] shadow-sm">
                    <div className="flex justify-between items-start">
                        <div>
                            <p className="text-[var(--color-muted)] text-sm font-bold uppercase">Suspended</p>
                            <h3 className="text-2xl font-bold text-[var(--color-text)] mt-1">12</h3>
                        </div>
                        <div className="p-2 bg-red-100/50 text-red-600 rounded-lg">
                            <IconBan size={20} />
                        </div>
                    </div>
                </div>
            </div>

            {/* User Table */}
            <div className="bg-[var(--color-card)] rounded-lg border border-[var(--color-bord)] shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-[var(--color-bord)] flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search freelancers..."
                            className="w-full pl-10 pr-4 py-2 bg-[var(--color-bg)] border border-[var(--color-bord)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-[var(--color-bord)] rounded-lg hover:bg-[var(--color-bg)] transition-colors text-[var(--color-text)]">
                        <IconFilter size={18} /> Filter
                    </button>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[var(--color-bg)] border-b border-[var(--color-bord)]">
                            <tr className="text-[var(--color-muted)] text-xs font-bold uppercase">
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Earnings</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-bord)]">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-[var(--color-bg)] transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                                                {user.avatar}
                                            </div>
                                            <div>
                                                <p className="font-bold text-[var(--color-text)]">{user.name}</p>
                                                <p className="text-xs text-[var(--color-muted)]">{user.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-[var(--color-text)] font-medium text-sm">{user.role}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${user.status === 'Verified' ? 'bg-green-100 text-green-700' :
                                                user.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                                    user.status === 'Suspended' ? 'bg-red-100 text-red-700' :
                                                        'bg-gray-100 text-gray-700'
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-[var(--color-text)] font-bold">{user.earnings}</td>
                                    <td className="px-6 py-4 text-[var(--color-muted)] text-sm">{user.joinDate}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-md" title="Login As User">
                                                <IconLogin size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-gray-100 text-[var(--color-text)] rounded-md" title="View Profile">
                                                <IconEye size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-red-50 text-red-600 rounded-md" title="Suspend User">
                                                <IconBan size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-[var(--color-bord)] flex justify-between items-center text-sm text-[var(--color-muted)]">
                    <p>Showing 1-5 of 120 results</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-1 border border-[var(--color-bord)] rounded hover:bg-[var(--color-bg)]">Prev</button>
                        <button className="px-3 py-1 bg-[var(--color-primary)] text-white rounded">1</button>
                        <button className="px-3 py-1 border border-[var(--color-bord)] rounded hover:bg-[var(--color-bg)]">2</button>
                        <button className="px-3 py-1 border border-[var(--color-bord)] rounded hover:bg-[var(--color-bg)]">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
