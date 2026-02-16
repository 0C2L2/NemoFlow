'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { MessageSquare, Brain, Eye, Zap, CheckCircle2, ArrowRight } from 'lucide-react'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import api from '@/lib/api'

interface Partner {
  id: string
  name: string
  logoUrl: string
  websiteUrl: string
}

export default function HomePage() {
  const [partners, setPartners] = useState<Partner[]>([])

  useEffect(() => {
    fetchPartners()
  }, [])

  const fetchPartners = async () => {
    try {
      const res = await api.get('/partners')
      setPartners(res.data)
    } catch (error) {
      console.error('Failed to fetch partners', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
            Social Media Intelligence
            <br />
            <span className="text-primary">Platform</span>
          </h1>
          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Auto-DM responders and AI-powered demand analysis. Turn social comments into actionable insights (starting with Instagram).
          </p>
          <div className="flex gap-4">
            <Link href="/register">
              <Button size="lg" className="gap-2">
                Start Free Trial
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Partners Carousel */}
      {partners.length > 0 && (
        <section className="container py-12 border-y">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm text-muted-foreground text-center mb-8">
              Trusted by leading brands
            </p>
            <div className="relative overflow-hidden">
              <div className="flex animate-scroll gap-12 items-center">
                {/* Partner logos - duplicate for seamless loop */}
                {[...partners, ...partners].map((partner, index) => (
                  <div key={`${partner.id}-${index}`} className="flex gap-12 items-center flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-32 filter grayscale hover:grayscale-0 transition-all opacity-60 hover:opacity-100">
                      {partner.logoUrl ? (
                        <img src={partner.logoUrl} alt={partner.name} className="max-h-12 w-auto object-contain" />
                      ) : (
                        <div className="text-xl font-bold text-muted-foreground">{partner.name}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-[58rem] text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
            Everything you need
          </h2>
          <p className="mt-4 leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Automate engagement and discover insights you never knew existed
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Zap className="mb-4 h-8 w-8 text-primary" />
              <CardTitle>Auto-DM Responders</CardTitle>
              <CardDescription>
                Instantly reply to comments with keyword triggers or AI intent detection
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Brain className="mb-4 h-8 w-8 text-primary" />
              <CardTitle>AI Demand Analysis</CardTitle>
              <CardDescription>
                Discover what customers really want from their comments with AI-powered insights
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <Eye className="mb-4 h-8 w-8 text-primary" />
              <CardTitle>Competitor Monitoring</CardTitle>
              <CardDescription>
                Track competitor posts and discover trending requests before they launch
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-[58rem] text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
            Simple Pricing
          </h2>
          <p className="mt-4 leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            Start free, upgrade when you're ready
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Lite</CardTitle>
              <CardDescription>For creators & micro-influencers</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$19</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">1 Instagram account</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">3 auto-DM flows</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">Basic comment storage</span>
                </li>
              </ul>
              <Button className="mt-6 w-full" variant="outline">
                Get Started
              </Button>
            </CardContent>
          </Card>
          <Card className="border-primary">
            <CardHeader>
              <CardTitle>Pro</CardTitle>
              <CardDescription>For businesses & brands</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$79</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">1 Instagram account</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">Unlimited auto-DM flows</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">AI demand analysis</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">Monitor 3 competitors</span>
                </li>
              </ul>
              <Button className="mt-6 w-full">Get Started</Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Enterprise</CardTitle>
              <CardDescription>For agencies & large brands</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">$299</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">Up to 5 Instagram accounts</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">Everything in Pro</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">Monitor 10 competitors</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  <span className="text-sm">API access</span>
                </li>
              </ul>
              <Button className="mt-6 w-full" variant="outline">
                Contact Sales
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
