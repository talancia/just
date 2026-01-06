"use client";

import {
    IconSearch,
    IconFilter,
    IconDownload,
    IconArrowsLeftRight,
    IconCurrencyDollar,
    IconClock,
    IconAlertCircle
} from "@tabler/icons-react";
import { useState } from "react";

// Mock Data
const MOCK_TRANSACTIONS = [
    { id: "TRX-8901", user: "Alice Johnson", type: "Milestone Payment", amount: "$500.00", fee: "$50.00", status: "In Escrow", date: "Oct 24, 2024, 10:30 AM", method: "Credit Card" },
    { id: "TRX-8902", user: "Bob Smith", type: "Payout", amount: "$1,200.00", fee: "$0.00", status: "Processing", date: "Oct 24, 2024, 09:15 AM", method: "PayPal" },
    { id: "TRX-8903", user: "Tech Solutions", type: "Project Deposit", amount: "$2,500.00", fee: "$250.00", status: "Completed", date: "Oct 23, 2024, 04:45 PM", method: "Bank Transfer" },
    { id: "TRX-8904", user: "Charlie Brown", type: "Refund", amount: "-$150.00", fee: "$0.00", status: "Refunded", date: "Oct 23, 2024, 02:20 PM", method: "Original Payment" },
    { id: "TRX-8905", user: "Diana Prince", type: "Subscription", amount: "$29.00", fee: "$0.00", status: "Completed", date: "Oct 23, 2024, 11:00 AM", method: "Stripe" },
];

export default function TransactionsPage() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-[var(--color-text)]">Transactions</h1>
                    <p className="text-[var(--color-muted)]">Monitor all financial movements across the platform.</p>
                </div>
                <button className="flex items-center gap-2 bg-[var(--color-card)] border border-[var(--color-bord)] px-4 py-2 rounded-lg hover:bg-[var(--color-bg)] text-[var(--color-text)]">
                    <IconDownload size={18} /> Export CSV
                </button>
            </div>

            {/* Financial Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase mb-1">Total Volume (GMV)</div>
                    <div className="text-2xl font-bold text-[var(--color-text)]">$4.2M</div>
                    <div className="text-xs text-green-500 font-medium">+12% this month</div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase mb-1">Held in Escrow</div>
                    <div className="text-2xl font-bold text-blue-500">$845k</div>
                    <div className="text-xs text-[var(--color-muted)]">Active projects</div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase mb-1">Net Revenue</div>
                    <div className="text-2xl font-bold text-green-600">$420k</div>
                    <div className="text-xs text-[var(--color-muted)]">Platform fees</div>
                </div>
                <div className="bg-[var(--color-card)] p-4 rounded-lg border border-[var(--color-bord)]">
                    <div className="text-[var(--color-muted)] text-xs font-bold uppercase mb-1">Pending Payouts</div>
                    <div className="text-2xl font-bold text-orange-500">$18.5k</div>
                    <div className="text-xs text-[var(--color-muted)]">Next batch: Today</div>
                </div>
            </div>

            {/* Transaction Table */}
            <div className="bg-[var(--color-card)] rounded-lg border border-[var(--color-bord)] shadow-sm overflow-hidden">
                <div className="p-4 border-b border-[var(--color-bord)] flex gap-4">
                    <div className="relative flex-1">
                        <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" size={18} />
                        <input
                            type="text"
                            placeholder="Search by ID, user or amount..."
                            className="w-full pl-10 pr-4 py-2 bg-[var(--color-bg)] border border-[var(--color-bord)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-[var(--color-bord)] rounded-lg hover:bg-[var(--color-bg)]">
                        <IconFilter size={18} /> Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[var(--color-bg)] border-b border-[var(--color-bord)] text-[var(--color-muted)] text-xs font-bold uppercase">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--color-bord)]">
                            {MOCK_TRANSACTIONS.map((trx) => (
                                <tr key={trx.id} className="hover:bg-[var(--color-bg)] transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm text-[var(--color-text)]">
                                        {trx.id}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-[var(--color-text)]">
                                        {trx.user}
                                        <div className="text-xs text-[var(--color-muted)] font-normal">{trx.method}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-[var(--color-text)]">
                                        {trx.type}
                                    </td>
                                    <td className="px-6 py-4 font-bold text-[var(--color-text)]">
                                        {trx.amount}
                                        {trx.fee !== "$0.00" && <span className="text-xs text-[var(--color-muted)] block">Fee: {trx.fee}</span>}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold inline-flex items-center gap-1 ${trx.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                trx.status === 'In Escrow' ? 'bg-blue-100 text-blue-700' :
                                                    trx.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                                                        trx.status === 'Refunded' ? 'bg-gray-200 text-gray-700' :
                                                            'bg-red-100 text-red-700'
                                            }`}>
                                            {trx.status === 'In Escrow' && <IconAlertCircle size={12} />}
                                            {trx.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-[var(--color-muted)]">
                                        {trx.date}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
