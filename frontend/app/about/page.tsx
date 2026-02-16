'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, Target, Users, TrendingUp, Heart, Zap } from 'lucide-react'
import api from '@/lib/api'

interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  avatarUrl: string
}

export default function AboutPage() {
  const [team, setTeam] = useState<TeamMember[]>([])

  useEffect(() => {
    fetchTeam()
  }, [])

  const fetchTeam = async () => {
    try {
      const res = await api.get('/team')
      setTeam(res.data)
    } catch (error) {
      console.error('Failed to fetch team', error)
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
            We're on a mission to help brands unlock the power of social comments
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            At Nemo Flow, we believe that every comment is an opportunity. We're building tools that help businesses turn customer feedback into actionable insights.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="container py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold mb-8">Our Story</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground mb-4">
              Nemo Flow was born from a simple observation: brands were spending hours manually reading Instagram comments, missing critical customer insights, and losing opportunities to engage with their audience.
            </p>
            <p className="text-muted-foreground mb-4">
              We saw that 83% of product ideas come from customer feedback, but brands didn't have the tools to analyze comment data effectively. Competitors were being monitored manually or not at all, and engagement automation was either spam or didn't exist.
            </p>
            <p className="text-muted-foreground">
              So we built Nemo Flow - a Social Media Intelligence Platform that combines auto-DM responders for instant ROI, AI-powered demand analysis for strategic value, and competitor monitoring for competitive advantage (starting with Instagram).
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="container py-24 bg-muted/50">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Mission & Values</h2>
            <p className="text-lg text-muted-foreground">
              What drives us every day
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  To empower businesses of all sizes to unlock the hidden value in their Instagram comments, turning customer feedback into actionable insights and automated engagement into competitive advantages.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Heart className="h-10 w-10 text-primary mb-4" />
                <CardTitle>Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  A world where no business misses critical customer feedback, where every comment is analyzed and every opportunity is captured, helping brands build better products and stronger relationships.
                </p>
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <Zap className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We continuously push the boundaries of what's possible with AI and automation.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Users className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Customer First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Every decision we make starts with our customers' needs and success.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-primary mb-2" />
                <CardTitle className="text-lg">Transparency</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We believe in honest communication, clear pricing, and open feedback.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      {team.length > 0 && (
        <section className="container py-24">
          <div className="mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Meet the Team</h2>
              <p className="text-lg text-muted-foreground">
                The people building Nemo Flow
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {team.map((member) => (
                <Card key={member.id} className="text-center overflow-hidden">
                  <div className="h-48 w-full bg-muted flex items-center justify-center">
                    {member.avatarUrl ? (
                      <img src={member.avatarUrl} alt={member.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="h-24 w-24 rounded-full bg-slate-300 flex items-center justify-center text-3xl font-bold text-slate-500">
                        {member.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <CardTitle>{member.name}</CardTitle>
                    <CardDescription className="font-medium text-primary">{member.role}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="container py-24 bg-muted/50">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">By The Numbers</h2>
            <p className="text-lg text-muted-foreground">
              Our impact so far
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Brands Trust Us</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <div className="text-muted-foreground">Comments Processed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">DMs Sent</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Insights Generated</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24">
        <div className="mx-auto max-w-2xl text-center">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-3xl">Ready to join us?</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Start your 7-day free trial and see what Nemo Flow can do for your business
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/register">
                <Button size="lg" variant="secondary">
                  Start Free Trial
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
