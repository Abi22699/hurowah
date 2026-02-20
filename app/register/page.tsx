'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, User, Briefcase, ArrowRight, Check, Search, MapPin } from 'lucide-react'
import chennaiAreas from '@/lib/constants'

export default function RegisterPage() {
    const [step, setStep] = useState(1) // 1: Select Type, 2: Form
    const [accountType, setAccountType] = useState<'customer' | 'vendor' | null>(null)
    const [showSuccess, setShowSuccess] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    // Form States
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        tankSize: '',
        isApartment: false,
        numHouses: '',
        area: '',
        cleaningCharge: '',
        numEmployees: '',
        monthlyIncome: '',
    })

    // Autocomplete State
    const [filteredAreas, setFilteredAreas] = useState<string[]>([])
    const [showSuggestions, setShowSuggestions] = useState(false)

    const handleSelectType = (type: 'customer' | 'vendor') => {
        setAccountType(type)
        setStep(2)
    }

    const handleBack = () => {
        setStep(1)
        setAccountType(null)
        setFormData({
            name: '',
            phone: '',
            email: '',
            tankSize: '',
            isApartment: false,
            numHouses: '',
            area: '',
            cleaningCharge: '',
            numEmployees: '',
            monthlyIncome: '',
        })
    }

    const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        setFormData({ ...formData, area: value })

        if (value.length > 0) {
            const filtered = chennaiAreas.filter(area =>
                area.toLowerCase().includes(value.toLowerCase())
            )
            setFilteredAreas(filtered)
            setShowSuggestions(true)
        } else {
            setShowSuggestions(false)
        }
    }

    const selectArea = (area: string) => {
        setFormData({ ...formData, area })
        setShowSuggestions(false)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        const endpoint = accountType === 'customer' ? '/api/register/customer' : '/api/register/vendor'
        const payload = accountType === 'customer'
            ? {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                tankSize: formData.tankSize,
                isApartment: formData.isApartment,
                numHouses: formData.isApartment ? parseInt(formData.numHouses) : 0,
                area: formData.area
            }
            : {
                name: formData.name, // using name field for company/personal name
                phone: formData.phone,
                cleaningCharge: parseFloat(formData.cleaningCharge),
                numEmployees: parseInt(formData.numEmployees),
                monthlyIncome: parseFloat(formData.monthlyIncome),
                areaCovering: formData.area
            }

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })

            if (res.ok) {
                setShowSuccess(true)
            } else {
                alert('Registration failed. Please try again.')
            }
        } catch (err) {
            console.error(err)
            alert('An error occurred.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (showSuccess) {
        return (
            <div className="min-h-screen bg-navy-primary flex items-center justify-center p-6">
                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-2">Registration Successful!</h2>
                    <p className="text-text-secondary mb-6">
                        Your details have been recorded. Our team will contact you shortly.
                    </p>
                    <Link href="/" className="btn-primary w-full py-3 rounded-xl font-bold text-navy-primary inline-flex justify-center">
                        Back to Home
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-navy-primary text-white">
            {/* Left Side: Visuals */}
            <div className="relative hidden lg:block h-full overflow-hidden">
                <div className="absolute inset-0 bg-navy-primary/60 mix-blend-multiply z-10" />
                <img
                    src="/images/hyrowah-innovation.jpg"
                    alt="Innovation"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-12">
                    <Link href="/" className="flex items-center gap-2 text-white/80 hover:text-white transition-colors group w-max">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Back to Home</span>
                    </Link>

                    <div>
                        <h1 className="text-4xl font-bold mb-4 leading-tight">
                            Join the future of <br />
                            <span className="text-yellow-DEFAULT">Water Intelligence.</span>
                        </h1>
                        <p className="text-lg text-white/70 max-w-md">
                            Whether you need smart monitoring for your property or want to grow your service business, Hyrowah is the platform for you.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Flow */}
            <div className="flex flex-col justify-center items-center p-6 sm:p-12 relative overflow-hidden">
                {/* Mobile Back Button */}
                <div className="lg:hidden absolute top-6 left-6 z-30">
                    <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back</span>
                    </Link>
                </div>

                <div className="w-full max-w-lg relative">
                    <AnimatePresence mode="wait">
                        {step === 1 ? (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-8"
                            >
                                <div className="text-center lg:text-left">
                                    <h2 className="text-3xl font-bold mb-2">Get Started</h2>
                                    <p className="text-text-secondary">Choose how you want to join Hyrowah.</p>
                                </div>

                                <div className="grid gap-4">
                                    <button
                                        onClick={() => handleSelectType('customer')}
                                        className="group relative flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-yellow-DEFAULT/50 transition-all text-left"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 group-hover:text-blue-300 transition-colors">
                                            <User className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-white mb-1 group-hover:text-yellow-DEFAULT transition-colors">I am a Customer</h3>
                                            <p className="text-sm text-text-secondary">I want to monitor my tanks.</p>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-text-secondary group-hover:translate-x-1 transition-transform group-hover:text-white" />
                                    </button>

                                    <button
                                        onClick={() => handleSelectType('vendor')}
                                        className="group relative flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-yellow-DEFAULT/50 transition-all text-left"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500/20 group-hover:text-yellow-300 transition-colors">
                                            <Briefcase className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-bold text-lg text-white mb-1 group-hover:text-yellow-DEFAULT transition-colors">I am a Vendor</h3>
                                            <p className="text-sm text-text-secondary">I provide water services.</p>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-text-secondary group-hover:translate-x-1 transition-transform group-hover:text-white" />
                                    </button>
                                </div>

                                <p className="text-center text-sm text-text-secondary">
                                    Admin Access?{' '}
                                    <Link href="/login" className="text-yellow-DEFAULT hover:underline">Log in</Link>
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.4 }}
                                className="space-y-6"
                            >
                                <button
                                    onClick={handleBack}
                                    className="flex items-center gap-2 text-sm text-text-secondary hover:text-white mb-4 transition-colors"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    Back to selection
                                </button>

                                <div>
                                    <h2 className="text-3xl font-bold mb-2">
                                        {accountType === 'customer' ? 'Customer Details' : 'Vendor Registration'}
                                    </h2>
                                    <p className="text-text-secondary">
                                        {accountType === 'customer'
                                            ? 'Please provide your details for installation.'
                                            : 'Join our service network.'}
                                    </p>
                                </div>

                                <form className="space-y-5" onSubmit={handleSubmit}>
                                    {/* Common Fields */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-secondary">Name {accountType === 'vendor' ? '/ Company Name' : ''}</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                            placeholder={accountType === 'customer' ? "Your Name" : "Company Name"}
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-text-secondary">Phone Number</label>
                                        <input
                                            type="tel"
                                            required
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                            placeholder="98765 43210"
                                        />
                                    </div>

                                    {accountType === 'customer' && (
                                        <>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-text-secondary">Email Address</label>
                                                <input
                                                    type="email"
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                    placeholder="john@example.com"
                                                />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-text-secondary">Tank Size (L)</label>
                                                    <input
                                                        type="text"
                                                        required
                                                        value={formData.tankSize}
                                                        onChange={(e) => setFormData({ ...formData, tankSize: e.target.value })}
                                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                        placeholder="e.g. 1000"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-text-secondary">Type</label>
                                                    <select
                                                        value={formData.isApartment ? 'apartment' : 'individual'}
                                                        onChange={(e) => setFormData({ ...formData, isApartment: e.target.value === 'apartment' })}
                                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all text-white"
                                                    >
                                                        <option value="individual" className="bg-navy-secondary">Individual House</option>
                                                        <option value="apartment" className="bg-navy-secondary">Apartment</option>
                                                    </select>
                                                </div>
                                            </div>

                                            {formData.isApartment && (
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-text-secondary">Number of Houses</label>
                                                    <input
                                                        type="number"
                                                        value={formData.numHouses}
                                                        onChange={(e) => setFormData({ ...formData, numHouses: e.target.value })}
                                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                        placeholder="e.g. 12"
                                                    />
                                                </div>
                                            )}

                                            <div className="space-y-2 relative">
                                                <label className="text-sm font-medium text-text-secondary">Area / Location</label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-text-secondary" />
                                                    <input
                                                        type="text"
                                                        required
                                                        value={formData.area}
                                                        onChange={handleAreaChange}
                                                        onFocus={() => formData.area && setShowSuggestions(true)}
                                                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                        placeholder="Start typing area (e.g. Adyar)"
                                                    />
                                                </div>
                                                {showSuggestions && (
                                                    <div className="absolute z-10 w-full mt-1 bg-navy-secondary border border-white/10 rounded-xl shadow-xl max-h-48 overflow-y-auto">
                                                        {filteredAreas.length > 0 ? (
                                                            filteredAreas.map((area) => (
                                                                <button
                                                                    key={area}
                                                                    type="button"
                                                                    onClick={() => selectArea(area)}
                                                                    className="w-full text-left px-4 py-2 hover:bg-white/5 text-sm transition-colors"
                                                                >
                                                                    {area}
                                                                </button>
                                                            ))
                                                        ) : (
                                                            <div className="px-4 py-2 text-text-secondary text-sm">No area found</div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}

                                    {accountType === 'vendor' && (
                                        <>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-text-secondary">Cleaning Charge (₹)</label>
                                                    <input
                                                        type="number"
                                                        required
                                                        value={formData.cleaningCharge}
                                                        onChange={(e) => setFormData({ ...formData, cleaningCharge: e.target.value })}
                                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                        placeholder="e.g. 1500"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-medium text-text-secondary">Num Employees</label>
                                                    <input
                                                        type="number"
                                                        required
                                                        value={formData.numEmployees}
                                                        onChange={(e) => setFormData({ ...formData, numEmployees: e.target.value })}
                                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                        placeholder="e.g. 5"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-text-secondary">Monthly Avg. Income (₹)</label>
                                                <input
                                                    type="number"
                                                    required
                                                    value={formData.monthlyIncome}
                                                    onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                    placeholder="e.g. 50000"
                                                />
                                            </div>

                                            <div className="space-y-2 relative">
                                                <label className="text-sm font-medium text-text-secondary">Area Covering</label>
                                                <div className="relative">
                                                    <Search className="absolute left-3 top-3.5 w-5 h-5 text-text-secondary" />
                                                    <input
                                                        type="text"
                                                        required
                                                        value={formData.area}
                                                        onChange={handleAreaChange}
                                                        onFocus={() => formData.area && setShowSuggestions(true)}
                                                        className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-yellow-DEFAULT focus:ring-1 focus:ring-yellow-DEFAULT outline-none transition-all placeholder-white/20"
                                                        placeholder="Select primary area"
                                                    />
                                                </div>
                                                {showSuggestions && (
                                                    <div className="absolute z-10 w-full mt-1 bg-navy-secondary border border-white/10 rounded-xl shadow-xl max-h-48 overflow-y-auto">
                                                        {filteredAreas.length > 0 ? (
                                                            filteredAreas.map((area) => (
                                                                <button
                                                                    key={area}
                                                                    type="button"
                                                                    onClick={() => selectArea(area)}
                                                                    className="w-full text-left px-4 py-2 hover:bg-white/5 text-sm transition-colors"
                                                                >
                                                                    {area}
                                                                </button>
                                                            ))
                                                        ) : (
                                                            <div className="px-4 py-2 text-text-secondary text-sm">No area found</div>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </>
                                    )}

                                    <button
                                        disabled={isSubmitting}
                                        className="w-full btn-primary py-3.5 rounded-xl font-bold text-navy-primary mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Submit Details'}
                                    </button>
                                </form>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    )
}
