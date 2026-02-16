'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, Calendar, Clock, ArrowRight, Search } from 'lucide-react'
import api from '@/lib/api'

// Types
interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  author: string
  publishedAt: string
  coverImage?: string
}

const categories = ['All', 'Strategy', 'Tips', 'Case Studies', 'News']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      // Pass query params if backend supports filtering at DB level
      // For now, we fetch all published and filter client-side for smoother UX on small datasets
      const res = await api.get('/blog')
      setPosts(res.data)
    } catch (error) {
      console.error('Failed to fetch blog posts', error)
    } finally {
      setLoading(false)
    }
  }

  // Filter posts based on category and search
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch = searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  // Sort by date desc (if API doesn't already)
  filteredPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())

  // Featured post logic: e.g. the latest one, or explicit field (schema has isPublished but not isFeatured yet)
  // For now, let's take the first one as featured.
  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null
  const recentPosts = filteredPosts.length > 1 ? filteredPosts.slice(1) : []

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <section className="container py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl">
            Insights, Tips & Strategies
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Everything you need to master Instagram marketing
          </p>
        </div>
      </section>

      {/* Search and Categories */}
      <section className="container pb-12">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
            {/* Categories */}
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="container py-12 text-center">
          <p className="text-muted-foreground">Loading articles...</p>
        </div>
      ) : (
        <>
          {/* Featured Post */}
          {featuredPost && !searchQuery && selectedCategory === 'All' && (
            <section className="container pb-12">
              <div className="mx-auto max-w-5xl">
                <h2 className="text-2xl font-bold mb-6">Latest Article</h2>
                <Card className="overflow-hidden">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="bg-muted h-64 md:h-auto flex items-center justify-center">
                      <div className="text-center text-muted-foreground">
                        {featuredPost.coverImage ? (
                          <img src={featuredPost.coverImage} alt={featuredPost.title} className="w-full h-full object-cover" />
                        ) : (
                          <>
                            <MessageSquare className="h-24 w-24 mx-auto mb-4 opacity-50" />
                            <p className="text-sm">No Cover Image</p>
                          </>
                        )}
                      </div>
                    </div>
                    <CardContent className="p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded">
                          {featuredPost.category}
                        </span>
                      </div>
                      <CardTitle className="text-2xl mb-3">{featuredPost.title}</CardTitle>
                      <CardDescription className="mb-4 line-clamp-3">{featuredPost.excerpt}</CardDescription>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(featuredPost.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {'5 min read'}
                        </div>
                      </div>
                      <Link href={`/blog/${featuredPost.slug}`}>
                        <Button>
                          Read Article
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </div>
                </Card>
              </div>
            </section>
          )}

          {/* Recent Posts */}
          <section className="container py-12">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-2xl font-bold mb-6">
                {searchQuery ? `Search Results (${filteredPosts.length})` : selectedCategory === 'All' ? 'Recent Posts' : `${selectedCategory} Posts`}
              </h2>
              {filteredPosts.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <p className="text-muted-foreground mb-4">No posts found.</p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedCategory('All')
                        setSearchQuery('')
                      }}
                    >
                      Clear Filters
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {recentPosts.map((post) => (
                    <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="bg-muted h-48 flex items-center justify-center relative">
                        {post.coverImage ? (
                          <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
                        ) : (
                          <div className="text-center text-muted-foreground">
                            <MessageSquare className="h-16 w-16 mx-auto mb-2 opacity-50" />
                            <p className="text-xs">No Image</p>
                          </div>
                        )}
                      </div>
                      <CardHeader>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded">
                            {post.category}
                          </span>
                        </div>
                        <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{post.excerpt}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {'5 min read'}
                          </div>
                        </div>
                        <Link href={`/blog/${post.slug}`}>
                          <Button variant="ghost" className="w-full">
                            Read More
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      {/* Newsletter Signup */}
      <section className="container py-24 bg-muted/50">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold mb-4">Get weekly Instagram marketing tips</h2>
          <p className="text-muted-foreground mb-6">
            Join thousands of marketers getting actionable insights delivered to their inbox
          </p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button>Subscribe</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
