'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { Calendar, Clock, ArrowLeft, User } from 'lucide-react'
import api from '@/lib/api'
import ReactMarkdown from 'react-markdown' // Ideally we use a markdown renderer, but standard text for now or dangerouslySetInnerHTML if strict.
// Note: ReactMarkdown needs installation. For now, let's just display text with line breaks or basic HTML if we trust the Admin input. 
// Safest is to just render text. If User wants Markdown, we'd need `npm install react-markdown`. 
// I'll stick to simple rendering for MVP.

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

export default function BlogPostPage() {
    const params = useParams()
    const slug = params.slug as string
    const [post, setPost] = useState<BlogPost | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchPost()
    }, [slug])

    const fetchPost = async () => {
        try {
            setLoading(true)
            const res = await api.get(`/blog/${slug}`)
            setPost(res.data)
        } catch (error) {
            console.error('Failed to fetch post', error)
            setError('Post not found')
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <p className="text-muted-foreground">Loading article...</p>
                </div>
                <Footer />
            </div>
        )
    }

    if (error || !post) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar />
                <div className="flex-1 container py-24 text-center">
                    <h1 className="text-3xl font-bold mb-4">Post Not Found</h1>
                    <p className="text-muted-foreground mb-8">The article you are looking for does not exist.</p>
                    <Link href="/blog">
                        <Button>Back to Blog</Button>
                    </Link>
                </div>
                <Footer />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="container py-24 md:py-32">
                <div className="mx-auto max-w-3xl">
                    <Link href="/blog">
                        <Button variant="ghost" className="mb-8 pl-0 hover:pl-0 hover:bg-transparent text-muted-foreground hover:text-foreground">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back to Blog
                        </Button>
                    </Link>

                    <div className="flex items-center gap-2 mb-6">
                        <span className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full">
                            {post.category}
                        </span>
                    </div>

                    <h1 className="font-heading text-4xl sm:text-5xl leading-tight mb-6">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-6 text-muted-foreground mb-8 border-b pb-8">
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                        </div>
                    </div>

                    {post.coverImage && (
                        <div className="mb-12 rounded-xl overflow-hidden shadow-lg">
                            <img src={post.coverImage} alt={post.title} className="w-full h-auto" />
                        </div>
                    )}

                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        {/* Simple whitespace rendering for MVP */}
                        {post.content.split('\n').map((paragraph, idx) => (
                            <p key={idx} className="mb-4">{paragraph}</p>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
