'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Shield, Users, LogOut, LayoutDashboard, Database, Zap, Activity, Globe, FileText, MessageSquare, BarChart, Target, Gavel } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { AuthService } from '@/lib/auth'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const pathname = usePathname()
    const [authorized, setAuthorized] = useState(false)

    useEffect(() => {
        // Client-side role check using AuthService (Cookies)
        const user = AuthService.getUser()

        if (!user) {
            router.push('/login')
            return
        }

        if (user.role !== 'ADMIN') {
            router.push('/dashboard') // Redirect non-admins
            return
        }

        setAuthorized(true)
    }, [router])

    if (!authorized) {
        return <div className="flex items-center justify-center h-screen">Verifying Access...</div>
    }

    const handleLogout = () => {
        document.cookie = 'token=; Max-Age=0; path=/;'
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        router.push('/login')
    }

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col fixed h-full">
                <div className="p-6 border-b border-slate-800">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <Shield className="h-6 w-6 text-red-500" />
                        <span>Nemo Admin</span>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">

                    <Link href="/admin/stats">
                        <Button
                            variant={pathname === '/admin/stats' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <LayoutDashboard className="mr-2 h-4 w-4" />
                            Dashboard
                        </Button>
                    </Link>
                    <Link href="/admin/users">
                        <Button
                            variant={pathname === '/admin/users' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Users className="mr-2 h-4 w-4" />
                            Users
                        </Button>
                    </Link>
                    <Link href="/admin/flows">
                        <Button
                            variant={pathname === '/admin/flows' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Zap className="mr-2 h-4 w-4" />
                            Flows
                        </Button>
                    </Link>
                    <Link href="/admin/activity">
                        <Button
                            variant={pathname === '/admin/activity' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Activity className="mr-2 h-4 w-4" />
                            Activity Logs
                        </Button>
                    </Link>
                    <Link href="/admin/social">
                        <Button
                            variant={pathname === '/admin/social' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Globe className="mr-2 h-4 w-4" />
                            Social Accounts
                        </Button>
                    </Link>
                    <Link href="/admin/posts">
                        <Button
                            variant={pathname === '/admin/posts' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <FileText className="mr-2 h-4 w-4" />
                            Posts
                        </Button>
                    </Link>
                    <Link href="/admin/comments">
                        <Button
                            variant={pathname === '/admin/comments' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <MessageSquare className="mr-2 h-4 w-4" />
                            Comments
                        </Button>
                    </Link>
                    <Link href="/admin/insights">
                        <Button
                            variant={pathname === '/admin/insights' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <BarChart className="mr-2 h-4 w-4" />
                            Insights Data
                        </Button>
                    </Link>
                    <Link href="/admin/appeals">
                        <Button
                            variant={pathname === '/admin/appeals' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Gavel className="mr-2 h-4 w-4" />
                            Appeals
                        </Button>
                    </Link>
                    <Link href="/admin/competitors">
                        <Button
                            variant={pathname === '/admin/competitors' ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Target className="mr-2 h-4 w-4" />
                            Competitors
                        </Button>
                    </Link>
                    <Link href="/admin/blog">
                        <Button
                            variant={pathname.startsWith('/admin/blog') ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <FileText className="mr-2 h-4 w-4" />
                            Blog
                        </Button>
                    </Link>
                    <Link href="/admin/partners">
                        <Button
                            variant={pathname.startsWith('/admin/partners') ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Users className="mr-2 h-4 w-4" />
                            Partners
                        </Button>
                    </Link>
                    <Link href="/admin/team">
                        <Button
                            variant={pathname.startsWith('/admin/team') ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <Users className="mr-2 h-4 w-4" />
                            Team
                        </Button>
                    </Link>
                    <Link href="/admin/faq">
                        <Button
                            variant={pathname.startsWith('/admin/faq') ? 'secondary' : 'ghost'}
                            className="w-full justify-start text-white hover:text-slate-900"
                        >
                            <MessageSquare className="mr-2 h-4 w-4" />
                            FAQs
                        </Button>
                    </Link>
                    {process.env.NODE_ENV !== 'production' && (
                        <a href="http://localhost:5555" target="_blank" rel="noopener noreferrer">
                            <Button
                                variant="ghost"
                                className="w-full justify-start text-white hover:text-slate-900"
                            >
                                <Database className="mr-2 h-4 w-4" />
                                Database (Dev Only)
                            </Button>
                        </a>
                    )}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <Button
                        variant="ghost"
                        className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/20 mt-2"
                        onClick={handleLogout}
                    >
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 p-8">
                {children}
            </main>
        </div>
    )
}
