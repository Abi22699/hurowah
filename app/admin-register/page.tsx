
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, User, Key, ArrowRight, Check } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminRegisterPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const router = useRouter()

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setIsSubmitting(true)

        if (password !== confirmPassword) {
            setError('Passwords do not match')
            setIsSubmitting(false)
            return
        }

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })

            const data = await res.json()

            if (res.ok) {
                alert('Registration Successful! Redirecting to login...')
                router.push('/login')
            } else {
                setError(data.message || 'Registration failed')
            }
        } catch (err) {
            setError('An error occurred. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 relative bg-navy-primary">
            {/* Background/Image Section (Left) */}
            <div className="relative hidden lg:block h-full overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <img
                    src="/images/water.jpg"
                    alt="Water ripples"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 z-20 flex flex-col justify-between p-12 text-white">
                    <Link href="/" className="flex items-center gap-2 group fit-content w-max">
                        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Back to Home</span>
                    </Link>

                    <div className="max-w-md">
                        <h1 className="text-4xl font-bold mb-4">Admin Access <span className="text-yellow-DEFAULT">Hyrowah</span></h1>
                        <p className="text-lg text-gray-200">
                            Create an admin account to manage your intelligent water management dashboard.
                        </p>
                    </div>
                </div>
            </div>

            {/* Form Section (Right) */}
            <div className="flex flex-col justify-center items-center p-6 sm:p-12 relative">
                {/* Mobile Back Button */}
                <div className="lg:hidden absolute top-6 left-6">
                    <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-white transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back</span>
                    </Link>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md space-y-8"
                >
                    <div className="text-center lg:text-left">
                        <div className="inline-block lg:hidden mb-6">
                            <img src="/images/Hyrowah_logo.png" alt="Hyrowah Logo" className="h-12 w-auto" />
                        </div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Create Admin Account</h2>
                        <p className="mt-2 text-sm text-text-secondary">
                            Already have an account?{' '}
                            <Link href="/login" className="font-medium text-yellow-DEFAULT hover:text-yellow-400 transition-colors">
                                Sign in
                            </Link>
                        </p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-6">
                        {error && (
                            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
                                {error}
                            </div>
                        )}

                        <div className="space-y-2">
                            <label htmlFor="email" className="block text-sm font-medium text-text-secondary">
                                Email address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                                    <User className="h-5 w-5" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-DEFAULT/50 focus:border-yellow-DEFAULT transition-all"
                                    placeholder="admin@hyrowah.com"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="password" className="block text-sm font-medium text-text-secondary">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                                    <Key className="h-5 w-5" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-DEFAULT/50 focus:border-yellow-DEFAULT transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-secondary">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-secondary">
                                    <Key className="h-5 w-5" />
                                </div>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-DEFAULT/50 focus:border-yellow-DEFAULT transition-all"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full btn-primary group relative flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-xl text-navy-primary bg-yellow-DEFAULT hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-DEFAULT transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Creating Account...' : 'Create Admin Account'}
                            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <p className="text-center text-xs text-text-secondary mt-8">
                        By clicking continue, you agree to our{' '}
                        <a href="#" className="text-white hover:underline">Terms of Service</a> and{' '}
                        <a href="#" className="text-white hover:underline">Privacy Policy</a>
                    </p>
                </motion.div>
            </div>
        </div>
    )
}
