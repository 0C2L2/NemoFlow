'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import api from '@/lib/api'
import { formatDate } from '@/lib/utils'
import { ArrowLeft, User, CreditCard, Activity, Shield, Users, MessageSquare } from 'lucide-react'

// Define types based on backend include
interface Transaction {
    id: string
    amount: number
    status: string
    createdAt: string
}

interface SocialAccount {
    id: string
    platform: string
    username: string
}

interface UserDetails {
    id: string
    name: string
    email: string
    role: string
    status: string
    tier: string
    plan: string
    createdAt: string
    transactions: Transaction[]
    accounts: SocialAccount[]
    flows: any[]
    _count: {
        flows: number
        accounts: number
        transactions: number
    }
}

export default function UserDetailsPage() {
    const params = useParams()
    const router = useRouter()
    const [user, setUser] = useState<UserDetails | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (params.id) {
            fetchUser(params.id as string)
        }
    }, [params.id])

    const fetchUser = async (id: string) => {
        try {
            const res = await api.get(`/admin/users/${id}`)
            setUser(res.data)
        } catch (error) {
            console.error('Failed to fetch user', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <div className="p-8">Loading user details...</div>
    if (!user) return <div className="p-8">User not found</div>

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/users">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                </Link>
                <h1 className="text-3xl font-bold">{user.name || 'Unknown User'}</h1>
                <Badge variant={user.role === 'ADMIN' ? 'destructive' : 'secondary'}>{user.role}</Badge>
                <Badge variant={user.status === 'BLOCKED' ? 'destructive' : 'outline'}>{user.status}</Badge>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Profile Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <User className="h-5 w-5" />
                            Profile Information
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">Email</span>
                            <span className="font-medium">{user.email}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">User ID</span>
                            <span className="font-mono text-sm">{user.id}</span>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">Joined</span>
                            <span>{formatDate(user.createdAt)}</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Subscription Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5" />
                            Subscription Plan
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">Current Plan</span>
                            <Badge className="text-lg">{user.plan}</Badge>
                        </div>
                        <div className="flex justify-between border-b pb-2">
                            <span className="text-muted-foreground">Total Spent</span>
                            <span className="font-medium">
                                ${user.transactions.reduce((acc, t) => acc + t.amount, 0)}
                            </span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Relations Tabs/Grid */}
            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Users className="h-5 w-5" />
                            Connected Accounts ({user._count.accounts})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {user.accounts.length === 0 ? (
                            <p className="text-muted-foreground text-sm">No accounts linked.</p>
                        ) : (
                            <ul className="space-y-2">
                                {user.accounts.map(acc => (
                                    <li key={acc.id} className="flex justify-between text-sm border p-2 rounded">
                                        <span>{acc.platform}</span>
                                        <span className="font-medium">@{acc.username || 'N/A'}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Activity className="h-5 w-5" />
                            Flows ({user._count.flows})
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground text-sm">
                            {user.flows.length > 0 ? `${user.flows.length} active flows` : 'No automation flows created.'}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5" />
                            Recent Transactions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {user.transactions.length === 0 ? (
                            <p className="text-muted-foreground text-sm">No transactions found.</p>
                        ) : (
                            <ul className="space-y-2">
                                {user.transactions.slice(0, 5).map(t => (
                                    <li key={t.id} className="flex justify-between text-sm border p-2 rounded">
                                        <span>${t.amount}</span>
                                        <Badge variant="outline" className="text-xs">{t.status}</Badge>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
