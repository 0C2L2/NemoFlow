'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, CheckCircle2, X, ArrowRight } from 'lucide-react'
import api from '@/lib/api'

interface FaqItem {
  id: string
  question: string
  answer: string
  category: string
  order: number
}

export default function PricingPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>([])

  useEffect(() => {
    fetchFaqs()
  }, [])

  const fetchFaqs = async () => {
    try {
      // Fetch all or filter by 'Pricing' if strict. For now fetching all.
      const res = await api.get('/faq')
      setFaqs(res.data)
    } catch (error) {
      console.error('Failed to fetch FAQs', error)
    }
  }

  const handleSubscribe = async (amount: number) => {
    try {
      // Call backend to create pending invoice
      const res = await api.post('/billing/create-invoice', { amount })
      const { transactionId } = res.data

      // Redirect to Mock Page
      window.location.href = `/click-mock?transId=${transactionId}&amount=${amount}`
    } catch (error) {
      console.error('Failed to initiate payment', error)
      alert('Failed to start payment. Please ensure you are logged in.')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl">
            Simple, transparent pricing
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Start free, upgrade when you're ready. All plans include a 7-day free trial.
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="container py-24">
        <div className="mx-auto max-w-5xl grid gap-8 md:grid-cols-3">
          {/* Lite */}
          <Card>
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
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Basic comment storage (30 days)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Simple engagement stats</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">No AI insights</span>
                </li>
                <li className="flex items-start gap-2">
                  <X className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">No competitor monitoring</span>
                </li>
              </ul>
              <Button className="w-full mt-6" variant="outline" onClick={() => handleSubscribe(19)}>
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          {/* Pro - Most Popular */}
          <Card className="border-primary border-2 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                Most Popular
              </span>
            </div>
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
                  <span className="text-sm">1 Instagram account</span>
                </li>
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
                  <span className="text-sm">Misunderstanding detection</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Sentiment analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Monitor 3 competitors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Comment storage (6 months)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Weekly insight reports (email)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Export data (CSV/PDF)</span>
                </li>
              </ul>
              <Button className="w-full mt-6" onClick={() => handleSubscribe(79)}>
                Start Free Trial
              </Button>
            </CardContent>
          </Card>

          {/* Enterprise */}
          <Card>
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
                  <span className="text-sm">Everything in Pro</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Monitor 10 competitors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Historical analysis (2 years)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Team collaboration (5 users)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">API access</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Priority support</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">Custom AI training</span>
                </li>
              </ul>
              <Link href="/contact">
                <Button className="w-full mt-6" variant="outline">
                  Contact Sales
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="container py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-3xl font-bold text-center mb-12">Compare Plans</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-4 font-semibold">Feature</th>
                  <th className="text-center p-4 font-semibold">Lite</th>
                  <th className="text-center p-4 font-semibold">Pro</th>
                  <th className="text-center p-4 font-semibold">Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4">Instagram Accounts</td>
                  <td className="text-center p-4">1</td>
                  <td className="text-center p-4">1</td>
                  <td className="text-center p-4">Up to 5</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Auto-DM Flows</td>
                  <td className="text-center p-4">3</td>
                  <td className="text-center p-4">Unlimited</td>
                  <td className="text-center p-4">Unlimited</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">AI Insights</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Competitor Monitoring</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">3 competitors</td>
                  <td className="text-center p-4">10 competitors</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Comment Storage</td>
                  <td className="text-center p-4">30 days</td>
                  <td className="text-center p-4">6 months</td>
                  <td className="text-center p-4">2 years</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Weekly Reports</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">Export Data</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4">API Access</td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <X className="h-5 w-5 text-muted-foreground mx-auto" />
                  </td>
                  <td className="text-center p-4">
                    <CheckCircle2 className="h-5 w-5 text-primary mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="p-4">Team Collaboration</td>
                  <td className="text-center p-4">1 user</td>
                  <td className="text-center p-4">1 user</td>
                  <td className="text-center p-4">5 users</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="container py-24 bg-muted/50">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqs.map((faq) => (
                <Card key={faq.id}>
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="container py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">All plans include 7-day free trial</h2>
          <p className="text-lg text-muted-foreground mb-8">
            No credit card required. Start exploring Nemo Flow today.
          </p>
          <Link href="/register">
            <Button size="lg">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
