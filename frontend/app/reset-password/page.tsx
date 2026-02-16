'use client'

import React, { useState, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageSquare, Lock, Eye, EyeOff, CheckCircle2 } from 'lucide-react'

function ResetPasswordContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const token = searchParams.get('token')
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    })
    const [passwordStrength, setPasswordStrength] = useState(0)

    const checkPasswordStrength = (password: string) => {
        let strength = 0
        if (password.length >= 8) strength++
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++
        if (password.match(/\d/)) strength++
        if (password.match(/[^a-zA-Z\d]/)) strength++
        setPasswordStrength(strength)
    }

    const handlePasswordChange = (password: string) => {
        setFormData({ ...formData, password })
        checkPasswordStrength(password)
    }

    const getStrengthColor = () => {
        if (passwordStrength <= 1) return 'bg-red-500'
        if (passwordStrength <= 2) return 'bg-yellow-500'
        if (passwordStrength <= 3) return 'bg-blue-500'
        return 'bg-green-500'
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (formData.password !== formData.confirmPassword) {
            alert('Passwords do not match')
            return
        }
        setLoading(true)
        // Simulate API call
        setTimeout(() => {
            setLoading(false)
            setSuccess(true)
            setTimeout(() => {
                router.push('/login')
            }, 3000)
        }, 1500)
    }

    if (!token) {
        return (
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-xl text-red-500">Invalid Link</CardTitle>
                    <CardDescription>
                        This password reset link is invalid or has expired.
                    </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Link href="/forgot-password">
                        <Button>Request a new link</Button>
                    </Link>
                </CardContent>
            </Card>
        )
    }

    if (success) {
        return (
            <Card className="w-full max-w-md">
                <CardContent className="py-12 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 mx-auto mb-4">
                        <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Password Reset!</h3>
                    <p className="text-muted-foreground mb-6">
                        Your password has been successfully updated. Redirecting to login...
                    </p>
                    <Link href="/login">
                        <Button>Log in now</Button>
                    </Link>
                </CardContent>
            </Card>
        )
    }

    return (
        <Card className="w-full max-w-md">
            <CardHeader className="space-y-1 text-center">
                <div className="flex justify-center mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <MessageSquare className="h-6 w-6" />
                    </div>
                </div>
                <CardTitle className="text-2xl">Set new password</CardTitle>
                <CardDescription>
                    Create a strong password for your account
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium">
                            New Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter new password"
                                required
                                value={formData.password}
                                onChange={(e) => handlePasswordChange(e.target.value)}
                                className="w-full pl-10 pr-10 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                            >
                                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                        {formData.password && (
                            <div className="space-y-1">
                                <div className="flex gap-1 h-1">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div
                                            key={i}
                                            className={`flex-1 rounded ${i <= passwordStrength ? getStrengthColor() : 'bg-muted'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {passwordStrength <= 1 && 'Weak'}
                                    {passwordStrength === 2 && 'Fair'}
                                    {passwordStrength === 3 && 'Good'}
                                    {passwordStrength >= 4 && 'Strong'}
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="text-sm font-medium">
                            Confirm Password
                        </label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirm new password"
                                required
                                value={formData.confirmPassword}
                                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                className="w-full pl-10 pr-10 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
                            >
                                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>
                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Reseting...' : 'Reset Password'}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}

export default function ResetPasswordPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 p-4">
            <Suspense fallback={<Card className="w-full max-w-md p-8 text-center">Loading...</Card>}>
                <ResetPasswordContent />
            </Suspense>
        </div>
    )
}
