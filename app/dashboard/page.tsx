
// Basic implementation of customer/vendor details dashboard
'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { User, Briefcase, Plus, Search, Filter } from 'lucide-react'

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState<'customers' | 'vendors'>('customers')
    const [customers, setCustomers] = useState<any[]>([])
    const [vendors, setVendors] = useState<any[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Fetch data from API
        fetch('/api/dashboard')
            .then(res => res.json())
            .then(data => {
                setCustomers(data.customers || [])
                setVendors(data.vendors || [])
                setIsLoading(false)
            })
            .catch(err => {
                console.error(err)
                setIsLoading(false)
            })
    }, [])

    return (
        <div className="min-h-screen bg-navy-primary text-white p-4 md:p-12">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold mb-1">Admin Dashboard</h1>
                        <p className="text-sm md:text-base text-text-secondary">Manage your water intelligence network</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 flex items-center gap-3">
                            <span className="text-sm text-text-secondary hidden sm:inline">Stat:</span>
                            <span className="font-bold text-blue-400 text-sm md:text-base">{customers.length} Customers</span>
                            <span className="w-px h-4 bg-white/10" />
                            <span className="font-bold text-yellow-400 text-sm md:text-base">{vendors.length} Vendors</span>
                        </div>
                    </div>
                </header>

                {/* Tabs */}
                <div className="flex gap-2 md:gap-4 mb-6 border-b border-white/10 pb-1 overflow-x-auto">
                    <button
                        onClick={() => setActiveTab('customers')}
                        className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-t-xl transition-all whitespace-nowrap ${activeTab === 'customers' ? 'bg-white/5 border-b-2 border-yellow-DEFAULT text-yellow-DEFAULT' : 'text-text-secondary hover:text-white'}`}
                    >
                        <User className="w-4 h-4" />
                        Customers
                    </button>
                    <button
                        onClick={() => setActiveTab('vendors')}
                        className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-t-xl transition-all whitespace-nowrap ${activeTab === 'vendors' ? 'bg-white/5 border-b-2 border-yellow-DEFAULT text-yellow-DEFAULT' : 'text-text-secondary hover:text-white'}`}
                    >
                        <Briefcase className="w-4 h-4" />
                        Vendors
                    </button>
                </div>

                {/* Content */}
                <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                    {isLoading ? (
                        <div className="p-12 text-center text-text-secondary">Loading data...</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-white/5 border-b border-white/10 text-text-secondary text-sm uppercase tracking-wider">
                                        {activeTab === 'customers' ? (
                                            <>
                                                <th className="p-4 pl-6 font-medium">Name</th>
                                                <th className="p-4 font-medium">Contact</th>
                                                <th className="p-4 font-medium">Area</th>
                                                <th className="p-4 font-medium">Type</th>
                                                <th className="p-4 font-medium">Tank Size</th>
                                            </>
                                        ) : (
                                            <>
                                                <th className="p-4 pl-6 font-medium">Company/Name</th>
                                                <th className="p-4 font-medium">Contact</th>
                                                <th className="p-4 font-medium">Area Covered</th>
                                                <th className="p-4 font-medium">Employees</th>
                                                <th className="p-4 font-medium">Avg Income</th>
                                            </>
                                        )}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {activeTab === 'customers' ? (
                                        customers.map((cust) => (
                                            <tr key={cust.id} className="hover:bg-white/5 transition-colors">
                                                <td className="p-4 pl-6 font-medium text-white">{cust.name}</td>
                                                <td className="p-4 text-text-secondary">
                                                    <div className="flex flex-col">
                                                        <span>{cust.phone}</span>
                                                        <span className="text-xs opacity-60">{cust.email}</span>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-text-secondary">{cust.area}</td>
                                                <td className="p-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${cust.is_apartment ? 'bg-purple-500/10 text-purple-400' : 'bg-green-500/10 text-green-400'}`}>
                                                        {cust.is_apartment ? `Apartment (${cust.num_houses})` : 'Individual House'}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-text-secondary">{cust.tank_size}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        vendors.map((vend) => (
                                            <tr key={vend.id} className="hover:bg-white/5 transition-colors">
                                                <td className="p-4 pl-6 font-medium text-white">{vend.name}</td>
                                                <td className="p-4 text-text-secondary">{vend.phone}</td>
                                                <td className="p-4 text-text-secondary">{vend.area_covering}</td>
                                                <td className="p-4 text-text-secondary">{vend.num_employees}</td>
                                                <td className="p-4 font-mono text-yellow-DEFAULT">₹{vend.monthly_income}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                            {((activeTab === 'customers' && customers.length === 0) || (activeTab === 'vendors' && vendors.length === 0)) && (
                                <div className="p-12 text-center text-text-secondary">No records found.</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
