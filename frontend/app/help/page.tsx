'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, Search, Book, Settings, Zap, ArrowRight, FileText } from 'lucide-react'

export default function HelpPage() {
    const [searchQuery, setSearchQuery] = useState('')

    const categories = [
        {
            title: 'Getting Started',
            icon: <Zap className="h-6 w-6 text-primary" />,
            description: 'Everything you need to set up your account and start using Nemo Flow.',
            articles: ['Account Setup Guide', 'Connecting Instagram', 'Your First Auto-DM Flow']
        },
        {
            title: 'Auto-DM Features',
            icon: <MessageSquare className="h-6 w-6 text-primary" />,
            description: 'Learn how to create powerful automation rules and manage responses.',
            articles: ['Keyword Triggers', 'AI Intent Detection', 'Message Templates', 'Rate Limits']
        },
        {
            title: 'Account & Billing',
            icon: <Settings className="h-6 w-6 text-primary" />,
            description: 'Manage your subscription, team members, and account settings.',
            articles: ['Subscription Plans', 'Payment Methods', 'Team Management', 'Security']
        },
        {
            title: 'Troubleshooting',
            icon: <Book className="h-6 w-6 text-primary" />,
            description: 'Solutions to common issues and error messages.',
            articles: ['Instagram Connection Issues', 'Webhook Delays', 'Login Problems']
        }
    ]

    const popularArticles = [
        'How to connect your Instagram Business account',
        'Setting up your first keyword auto-reply',
        'Understanding AI intent confidence scores',
        'Pricing and billing FAQ',
        'Troubleshooting webhook connection'
    ]

    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <Navbar />

            {/* Hero */}
            <section className="bg-muted/50 py-24">
                <div className="container max-w-4xl text-center">
                    <h1 className="font-heading text-4xl font-bold mb-6">How can we help you?</h1>
                    <div className="relative max-w-2xl mx-auto">
                        <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search for answers..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-12 pl-12 pr-4 rounded-lg border border-input bg-background shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                    </div>
                </div>
            </section>

            {/* Popular Articles */}
            <section className="container py-12">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-xl font-semibold mb-6">Popular Articles</h2>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {popularArticles.map((article, i) => (
                            <Link key={i} href="#" className="block group">
                                <Card className="h-full hover:shadow-md transition-shadow">
                                    <CardContent className="p-4 flex items-start gap-3">
                                        <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                                        <span className="text-sm font-medium group-hover:text-primary transition-colors">
                                            {article}
                                        </span>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="container pb-24">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-bold mb-8">Browse by Category</h2>
                    <div className="grid gap-8 md:grid-cols-2">
                        {categories.map((category, i) => (
                            <Card key={i} className="hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="p-2 rounded-lg bg-primary/10">
                                            {category.icon}
                                        </div>
                                        <CardTitle>{category.title}</CardTitle>
                                    </div>
                                    <CardDescription>
                                        {category.description}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2">
                                        {category.articles.map((article, j) => (
                                            <li key={j}>
                                                <Link href="#" className="flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
                                                    <ArrowRight className="h-3 w-3 mr-2" />
                                                    {article}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="#" className="inline-block mt-4 text-sm font-medium text-primary hover:underline">
                                        View all {category.title} articles
                                    </Link>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Still need help */}
            <section className="container pb-24">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl font-bold mb-4">Still need help?</h2>
                    <p className="text-muted-foreground mb-8">
                        Can't find what you're looking for? Our support team is here for you.
                    </p>
                    <Link href="/contact">
                        <Button size="lg">Contact Support</Button>
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    )
}
