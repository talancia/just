"use client";

import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { EarningsChart } from "@/components/dashboard/EarningsChart";
import { YearlySalesChart } from "@/components/dashboard/YearlySalesChart";
import { IconCurrencyDollar, IconShoppingBag, IconActivity, IconUser, IconShield } from "@tabler/icons-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">

      {/* ROW 1: Key Stats Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* User Growth */}
        <div className="bg-[var(--color-card)] p-6 rounded-lg shadow-sm border border-[var(--color-bord)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <IconUser size={80} />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">
            <span className="p-1.5 rounded-md bg-blue-100 text-blue-600 dark:bg-blue-900/30"><IconUser size={18} /></span> User Growth
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Total Users</p>
              <h4 className="text-2xl font-bold text-[var(--color-text)]">24,500</h4>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">New Signups</p>
                <p className="text-[var(--color-text)] font-medium">125 <span className="text-xs text-green-500 font-bold">(Today)</span></p>
              </div>
              <div className="text-right">
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Active / Inactive</p>
                <p className="text-[var(--color-text)] font-medium"><span className="text-green-500">18k</span> / <span className="text-gray-500">6.5k</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Market Activity */}
        <div className="bg-[var(--color-card)] p-6 rounded-lg shadow-sm border border-[var(--color-bord)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <IconActivity size={80} />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">
            <span className="p-1.5 rounded-md bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30"><IconActivity size={18} /></span> Market Activity
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Total Jobs Posted</p>
              <h4 className="text-2xl font-bold text-[var(--color-text)]">1,240</h4>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Proposals Sent</p>
                <p className="text-[var(--color-text)] font-medium">8,530</p>
              </div>
              <div className="text-right">
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Job Fill Rate</p>
                <p className="text-[var(--color-text)] font-medium flex items-center gap-1 justify-end text-cyan-500">78% <IconActivity size={14} /></p>
              </div>
            </div>
          </div>
        </div>

        {/* Financials */}
        <div className="bg-[var(--color-card)] p-6 rounded-lg shadow-sm border border-[var(--color-bord)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <IconCurrencyDollar size={80} />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">
            <span className="p-1.5 rounded-md bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30"><IconCurrencyDollar size={18} /></span> Financials
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Total Volume (GMV)</p>
              <h4 className="text-2xl font-bold text-[var(--color-text)]">$4.2M</h4>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Commission</p>
                <p className="text-[var(--color-text)] font-medium text-green-500">$420k</p>
              </div>
              <div className="text-right">
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Pending Payouts</p>
                <p className="text-[var(--color-text)] font-medium text-orange-500">$18.5k</p>
              </div>
            </div>
          </div>
        </div>

        {/* Safety */}
        <div className="bg-[var(--color-card)] p-6 rounded-lg shadow-sm border border-[var(--color-bord)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <IconShield size={80} />
          </div>
          <h3 className="text-lg font-bold text-[var(--color-text)] mb-4 flex items-center gap-2">
            <span className="p-1.5 rounded-md bg-red-100 text-red-600 dark:bg-red-900/30"><IconShield size={18} /></span> Safety
          </h3>
          <div className="space-y-4">
            <div>
              <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Open Disputes</p>
              <h4 className="text-2xl font-bold text-[var(--color-text)]">14</h4>
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Flagged Profiles</p>
                <p className="text-[var(--color-text)] font-medium text-red-500">23</p>
              </div>
              <div className="text-right">
                <p className="text-[var(--color-muted)] text-xs uppercase font-bold">Reported Jobs</p>
                <p className="text-[var(--color-text)] font-medium">5</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* ROW 2: Revenue & Earnings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="col-span-2 bg-[var(--color-card)] rounded-lg shadow-sm border border-[var(--color-bord)] p-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="text-lg font-bold text-[var(--color-text)]">Revenue Updates</h3>
              <p className="text-sm text-[var(--color-muted)]">Overview of Profit</p>
            </div>
            <select className="bg-[var(--color-bg)] border border-[var(--color-bord)] text-[var(--color-text)] text-sm rounded-md px-3 py-1 outline-none">
              <option>March 2024</option>
              <option>April 2024</option>
            </select>
          </div>
          <RevenueChart />
        </div>

        {/* Bar Chart & Stats */}
        <div className="space-y-6">
          <div className="bg-[var(--color-card)] rounded-lg shadow-sm border border-[var(--color-bord)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[var(--color-text)]">Monthly Earnings</h3>
              <div className="h-10 w-10 bg-[var(--color-primary)] rounded-full flex items-center justify-center text-white cursor-pointer hover:opacity-90 transition-opacity">
                <IconCurrencyDollar size={24} />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-[var(--color-text)] mb-2">$6,820</h2>
            <span className="text-[var(--color-muted)] text-sm">+9% last year</span>
            <div className="mt-4">
              <EarningsChart />
            </div>
          </div>

          <div className="bg-[var(--color-card)] rounded-lg shadow-sm border border-[var(--color-bord)] p-6">
            <h3 className="text-lg font-bold text-[var(--color-text)] mb-4">Yearly Sales</h3>
            <div className="flex items-center gap-6">
              <div>
                <h4 className="text-2xl font-bold text-[var(--color-text)]">$43,246</h4>
                <p className="text-xs text-[var(--color-muted)]">+10% last year</p>
              </div>
              <div className="ml-auto">
                <YearlySalesChart />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 3: Tables (Transactions & Products) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-[var(--color-card)] rounded-lg shadow-sm border border-[var(--color-bord)] overflow-hidden">
          <div className="p-6 border-b border-[var(--color-bord)]">
            <h3 className="text-lg font-bold text-[var(--color-text)]">Recent Transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[var(--color-bg)] text-[var(--color-muted)] text-xs font-semibold uppercase">
                <tr>
                  <th className="p-4">Id</th>
                  <th className="p-4">Agency</th>
                  <th className="p-4">Team</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-bord)]">
                {[1, 2, 3, 4].map(i => (
                  <tr key={i} className="hover:bg-[var(--color-bg)] transition-colors">
                    <td className="p-4 text-[var(--color-text)] text-sm">#503{i}</td>
                    <td className="p-4">
                      <p className="text-[var(--color-text)] text-sm font-bold">Tech Solutions</p>
                      <p className="text-[var(--color-muted)] text-xs">Payment for Dev</p>
                    </td>
                    <td className="p-4">
                      <div className="flex -space-x-2">
                        <div className="h-8 w-8 rounded-full bg-gray-300 border-2 border-[var(--color-card)]"></div>
                        <div className="h-8 w-8 rounded-full bg-gray-400 border-2 border-[var(--color-card)]"></div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full">Success</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Product Performance */}
        <div className="bg-[var(--color-card)] rounded-lg shadow-sm border border-[var(--color-bord)] overflow-hidden">
          <div className="p-6 border-b border-[var(--color-bord)]">
            <h3 className="text-lg font-bold text-[var(--color-text)]">Top Performance</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-[var(--color-bg)] text-[var(--color-muted)] text-xs font-semibold uppercase">
                <tr>
                  <th className="p-4">Assigned</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Budget</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-bord)]">
                {[1, 2, 3, 4].map(i => (
                  <tr key={i} className="hover:bg-[var(--color-bg)] transition-colors">
                    <td className="p-4">
                      <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xs">SM</div>
                    </td>
                    <td className="p-4">
                      <p className="text-[var(--color-text)] text-sm font-bold">Sunil Joshi</p>
                      <p className="text-[var(--color-muted)] text-xs">Web Designer</p>
                    </td>
                    <td className="p-4">
                      <span className="text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-full">Low</span>
                    </td>
                    <td className="p-4 text-[var(--color-text)] text-sm font-medium">$3.9k</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
