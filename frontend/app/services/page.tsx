import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, Zap, Brain, Eye, BarChart3, Settings, CheckCircle2, ArrowRight } from 'lucide-react'

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl">
            Everything you need to master Instagram engagement
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Automate responses, discover insights, and monitor competitors - all in one platform
          </p>
        </div>
      </section>

      {/* Service Categories */}
      <section className="container py-24">
        <div className="space-y-24">
          {/* Auto-DM Automation */}
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Zap className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold">Auto-DM Automation</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                Instantly reply to Instagram comments with intelligent automation. Save hours every week while never missing a customer question.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Keyword Triggers:</strong> Automatically respond when comments contain specific keywords like "link", "price", "delivery"</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>AI Intent Detection:</strong> Use GPT-4o to understand comment intent and respond intelligently</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Custom Message Templates:</strong> Create personalized responses for different scenarios</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Rate Limiting & Safety:</strong> Built-in protection (150 DMs/hour max) to comply with Instagram policies</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>One DM Per User Rule:</strong> Prevents spam by ensuring each user receives only one DM per post</span>
                </li>
              </ul>
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm font-medium mb-2">Use Cases:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Auto-send product links when users ask "link please"</li>
                  <li>• Respond to price inquiries instantly</li>
                  <li>• Provide delivery information automatically</li>
                  <li>• Answer frequently asked questions</li>
                </ul>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center text-muted-foreground">
                <Zap className="h-24 w-24 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Screenshot placeholder</p>
                <p className="text-xs">Auto-DM Flow Builder</p>
              </div>
            </div>
          </div>

          {/* AI-Powered Insights */}
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="order-2 md:order-1 bg-muted rounded-lg p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center text-muted-foreground">
                <Brain className="h-24 w-24 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Screenshot placeholder</p>
                <p className="text-xs">AI Insights Dashboard</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Brain className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold">AI-Powered Insights</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                Discover what your customers really want from their comments. Turn thousands of comments into actionable business insights.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Demand Categorization:</strong> AI groups comments by theme (e.g., "delivery questions", "price concerns") and weights by likes</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Sentiment Analysis:</strong> Understand overall customer sentiment (positive/neutral/negative) with visual breakdowns</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Misunderstanding Detection:</strong> Find repeated questions and confusion patterns that need clarification</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Trend Identification:</strong> Spot emerging trends and requests before they become mainstream</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Weekly Reports:</strong> Get automated email reports with key insights delivered to your inbox</span>
                </li>
              </ul>
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm font-medium mb-2">Use Cases:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Discover new product ideas from customer requests</li>
                  <li>• Identify content gaps and misunderstandings</li>
                  <li>• Track sentiment trends over time</li>
                  <li>• Make data-driven decisions based on customer feedback</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Competitor Monitoring */}
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold">Competitor Monitoring</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                Track competitor posts and discover trending requests before they launch new products. Stay ahead of the competition.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Track Competitor Posts:</strong> Monitor public posts from up to 10 competitors (Enterprise plan)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Analyze Their Engagement:</strong> See what requests and complaints competitors receive</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Discover Trending Requests:</strong> Identify what customers want before competitors launch it</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Competitive Intelligence:</strong> Compare your performance with competitors</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Daily Analysis:</strong> Automated daily reports on competitor activity</span>
                </li>
              </ul>
              <div className="bg-muted rounded-lg p-4">
                <p className="text-sm font-medium mb-2">Use Cases:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Monitor competitor product launches</li>
                  <li>• Discover market opportunities</li>
                  <li>• Learn from competitor mistakes</li>
                  <li>• Stay ahead of industry trends</li>
                </ul>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center text-muted-foreground">
                <Eye className="h-24 w-24 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Screenshot placeholder</p>
                <p className="text-xs">Competitor Insights Dashboard</p>
              </div>
            </div>
          </div>

          {/* Analytics & Reporting */}
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="order-2 md:order-1 bg-muted rounded-lg p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center text-muted-foreground">
                <BarChart3 className="h-24 w-24 mx-auto mb-4 opacity-50" />
                <p className="text-sm">Screenshot placeholder</p>
                <p className="text-xs">Analytics Dashboard</p>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <h2 className="text-3xl font-bold">Analytics & Reporting</h2>
              </div>
              <p className="text-lg text-muted-foreground mb-6">
                Real-time dashboard with comprehensive analytics. Export data and generate professional reports.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Real-time Dashboard:</strong> See DMs sent, comments processed, and insights generated in real-time</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Export to CSV/PDF:</strong> Download insights and data for offline analysis</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Email Reports:</strong> Weekly automated reports delivered to your inbox</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Custom Date Ranges:</strong> Analyze data for any time period</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Visual Charts:</strong> Beautiful charts and graphs for easy understanding</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="container py-24 bg-muted/50">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Built for Every Industry</h2>
            <p className="text-lg text-muted-foreground">
              Tailored solutions for different business types
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>E-commerce Brands</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Auto-respond to product inquiries, track demand for new products, and monitor competitor launches.
                </p>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Product link automation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Inventory demand tracking</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Restaurants & Cafes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Handle delivery questions, menu requests, and discover what customers want on your menu.
                </p>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Delivery area automation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Menu item demand analysis</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Beauty & Fashion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Track trending requests, monitor competitor collections, and engage with style inquiries.
                </p>
                <ul className="text-sm space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Style inquiry automation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                    <span>Trend identification</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Connect */}
      <section className="container py-24">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">How to Connect Platforms</h2>
            <p className="text-lg text-muted-foreground">
              Get started in minutes
            </p>
          </div>
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    1
                  </div>
                  <CardTitle>Create Your Nemo Flow Account</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Sign up with your email and password. No credit card required for the 7-day free trial.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    2
                  </div>
                  <CardTitle>Go to Settings → Connected Services</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  In your dashboard, navigate to Settings and find the "Connected Services" section.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    3
                  </div>
                  <CardTitle>Click "Connect Instagram"</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Authorize Nemo Flow to access your Instagram Business account via secure OAuth.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold">
                    4
                  </div>
                  <CardTitle>Start Using Features</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Once connected, you can create auto-DM flows, view insights, and monitor competitors immediately.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">See it in action</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Start your free trial and experience the power of Instagram intelligence
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
