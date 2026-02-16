'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, X } from 'lucide-react'
import api from '@/lib/api'

// Define the plan type if not available globally
type Plan = 'FREE' | 'LITE' | 'PRO' | 'ENTERPRISE'

export default function DashboardPlansPage() {
    const [currentPlan, setCurrentPlan] = useState<Plan>('FREE')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchSubscription()
    }, [])

    const fetchSubscription = async () => {
        try {
            const res = await api.get('/auth/me')
            console.log('User data:', res.data)
            // Check both nesting levels depending on how 'me' returns data (NestJS guards typically return user object directly)
            const userData = res.data.user || res.data
            setCurrentPlan(userData.plan || 'FREE')
        } catch (error) {
            console.error('Failed to fetch subscription', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubscribe = async (amount: number) => {
        try {
            const res = await api.post('/billing/create-invoice', { amount })
            const { transactionId } = res.data
            window.location.href = `/click-mock?transId=${transactionId}&amount=${amount}`
        } catch (error: any) {
            console.error('Failed to initiate payment', error)
            alert(`Failed to start payment: ${error.response?.data?.message || error.message}`)
        }
    }

    if (loading) {
        return <div className="p-8">Loading subscription details...</div>
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Subscription Plans</h1>
                <p className="text-muted-foreground">Manage your subscription and billing.</p>
            </div>

            {currentPlan !== 'FREE' && (
                <div className="bg-green-50 border border-green-200 text-green-800 p-4 rounded-lg mb-6">
                    You are currently subscribed to the <strong>{currentPlan}</strong> plan.
                </div>
            )}

            <div className="grid gap-8 md:grid-cols-3">
                {/* Lite */}
                <Card className={currentPlan === 'LITE' ? 'border-primary border-2' : ''}>
                    <CardHeader>
                        <CardTitle>Lite</CardTitle>
                        <CardDescription>For creators & micro-influencers</CardDescription>
                        <div className="mt-4">
                            <span className="text-4xl font-bold">$19</span>
                            <span className="text-muted-foreground">/mo</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">1 Instagram account</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">3 auto-DM flows</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <X className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-muted-foreground">No AI insights</span>
                            </li>
                        </ul>
                        <Button
                            className="w-full mt-6"
                            variant={currentPlan === 'LITE' ? 'secondary' : 'outline'}
                            disabled={currentPlan === 'LITE'}
                            onClick={() => handleSubscribe(19)}
                        >
                            {currentPlan === 'LITE' ? 'Current Plan' : 'Upgrade to Lite'}
                        </Button>
                    </CardContent>
                </Card>

                {/* Pro */}
                <Card className={currentPlan === 'PRO' ? 'border-primary border-2 relative' : 'relative'}>
                    {currentPlan !== 'PRO' && (
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                            <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                                Recommended
                            </span>
                        </div>
                    )}
                    <CardHeader>
                        <CardTitle>Pro</CardTitle>
                        <CardDescription>For businesses & brands</CardDescription>
                        <div className="mt-4">
                            <span className="text-4xl font-bold">$79</span>
                            <span className="text-muted-foreground">/mo</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">Unlimited auto-DM flows</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">AI demand analysis</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">Weekly reports</span>
                            </li>
                        </ul>
                        <Button
                            className="w-full mt-6"
                            variant={currentPlan === 'PRO' ? 'secondary' : 'default'}
                            disabled={currentPlan === 'PRO'}
                            onClick={() => handleSubscribe(79)}
                        >
                            {currentPlan === 'PRO' ? 'Current Plan' : 'Upgrade to Pro'}
                        </Button>
                    </CardContent>
                </Card>

                {/* Enterprise */}
                <Card className={currentPlan === 'ENTERPRISE' ? 'border-primary border-2' : ''}>
                    <CardHeader>
                        <CardTitle>Enterprise</CardTitle>
                        <CardDescription>For agencies & large brands</CardDescription>
                        <div className="mt-4">
                            <span className="text-4xl font-bold">$299</span>
                            <span className="text-muted-foreground">/mo</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">Up to 5 Instagram accounts</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">Priority support</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-sm">API Access</span>
                            </li>
                        </ul>
                        <Button
                            className="w-full mt-6"
                            variant={currentPlan === 'ENTERPRISE' ? 'secondary' : 'outline'}
                            disabled={currentPlan === 'ENTERPRISE'}
                            onClick={() => handleSubscribe(299)}
                        >
                            {currentPlan === 'ENTERPRISE' ? 'Current Plan' : 'Upgrade to Enterprise'}
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
