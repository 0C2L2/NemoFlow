'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { MessageSquare, Zap, Brain, Activity, Settings, LogOut, Bot } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AuthService } from '@/lib/auth'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: MessageSquare },
  { name: 'Flows', href: '/dashboard/flows', icon: Zap },
  { name: 'Simulator', href: '/dashboard/simulator', icon: Bot },
  { name: 'Insights', href: '/dashboard/insights', icon: Brain },
  { name: 'Plans', href: '/dashboard/plans', icon: Zap },
  { name: 'Activity', href: '/dashboard/activity', icon: Activity },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  useEffect(() => {
    const user = AuthService.getUser()
    if (user && user.role === 'ADMIN') {
      // Strict Isolation: Admins should not see user dashboard
      router.push('/admin')
    }
  }, [router])

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow border-r bg-card">
          <div className="flex items-center gap-2 px-6 py-6 border-b">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <MessageSquare className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">Nemo Flow</span>
          </div>
          <nav className="flex-1 px-4 py-4 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <div className="px-4 py-4 border-t">
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <Settings className="h-5 w-5" />
              Settings
            </Link>
            <Button
              variant="ghost"
              className="w-full justify-start mt-2"
              onClick={() => AuthService.logout()}
            >
              <LogOut className="h-5 w-5 mr-3" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="md:pl-64">
        <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="flex h-16 items-center justify-between px-4 md:px-8">
            <h1 className="text-2xl font-semibold">
              {navigation.find((item) => item.href === pathname)?.name || 'Dashboard'}
            </h1>
            <div className="flex items-center gap-4">
              {/* Account info placeholder */}
              <div className="text-sm text-muted-foreground">
                @username
              </div>
            </div>
          </div>
        </div>
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  )
}
