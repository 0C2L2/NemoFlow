'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Users, Zap, MessageSquare, Globe, FileText, BarChart, Clock, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import api from '@/lib/api'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts'

interface AdminStats {
    counts: {
        users: number
        users24h: number
        users7d: number
        users30d: number
        flows: number
        messages: number
        accounts: number
        posts: number
        comments: number
    }
    signupsHistory: Array<{ date: string; count: number }>
    recentActivity: Array<{
        id: string
        status: string
        sentAt: string
        flow: { name: string }
    }>
}

export default function AdminStatsPage() {
    const [stats, setStats] = useState<AdminStats | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.get('/admin/stats')
            .then(res => {
                setStats(res.data)
                setLoading(false)
            })
            .catch(err => {
                console.error(err)
                setLoading(false)
            })
    }, [])

    if (loading) return <div className="p-8 text-center text-muted-foreground">Loading dashboard data...</div>
    if (!stats) return <div className="p-8 text-center text-red-500">Failed to load stats.</div>

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-muted-foreground">Platform analytics and growth metrics.</p>
            </div>

            {/* Growth Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.counts.users}</div>
                        <p className="text-xs text-muted-foreground">Lifetime registered users</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New (24h)</CardTitle>
                        <Clock className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">+{stats.counts.users24h}</div>
                        <p className="text-xs text-muted-foreground">Signups in last 24 hours</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New (7d)</CardTitle>
                        <Calendar className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">+{stats.counts.users7d}</div>
                        <p className="text-xs text-muted-foreground">Signups in last 7 days</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New (30d)</CardTitle>
                        <Calendar className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">+{stats.counts.users30d}</div>
                        <p className="text-xs text-muted-foreground">Signups in last 30 days</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Chart Section */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>User Growth Trend</CardTitle>
                        <CardDescription>Daily signups over the last 30 days</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={stats.signupsHistory}>
                                    <defs>
                                        <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="date"
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => new Date(value).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                    />
                                    <YAxis
                                        stroke="#888888"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                        tickFormatter={(value) => `${value}`}
                                    />
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                        labelStyle={{ color: '#64748b' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="count"
                                        stroke="#8884d8"
                                        fillOpacity={1}
                                        fill="url(#colorCount)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Engagement Stats */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Platform Engagement</CardTitle>
                        <CardDescription>All-time activity metrics</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-100 rounded-full text-blue-600">
                                        <Zap className="h-5 w-5" />
                                    </div>
                                    <span className="font-medium">Automation Flows</span>
                                </div>
                                <span className="text-xl font-bold">{stats.counts.flows}</span>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 rounded-full text-green-600">
                                        <MessageSquare className="h-5 w-5" />
                                    </div>
                                    <span className="font-medium">Messages Sent</span>
                                </div>
                                <span className="text-xl font-bold">{stats.counts.messages}</span>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-purple-100 rounded-full text-purple-600">
                                        <Globe className="h-5 w-5" />
                                    </div>
                                    <span className="font-medium">Social Accounts</span>
                                </div>
                                <span className="text-xl font-bold">{stats.counts.accounts}</span>
                            </div>
                            <div className="flex items-center justify-between p-3 border rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-orange-100 rounded-full text-orange-600">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <span className="font-medium">Total Posts</span>
                                </div>
                                <span className="text-xl font-bold">{stats.counts.posts}</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Recent System Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {stats.recentActivity.map((log) => (
                            <div key={log.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                <div className="flex items-center gap-4">
                                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            Executed Flow: {log.flow?.name || 'Unknown Flow'}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Status: <span className={log.status === 'SUCCESS' ? 'text-green-600' : 'text-red-500'}>{log.status}</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                    {formatDate(log.sentAt)}
                                </div>
                            </div>
                        ))}
                        {stats.recentActivity.length === 0 && (
                            <div className="text-center text-muted-foreground py-4">No recent activity recorded.</div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
