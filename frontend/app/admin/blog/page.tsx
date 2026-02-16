'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit, Trash2 } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface BlogPost {
    id: string
    title: string
    category: string
    isPublished: boolean
    createdAt: string
}

export default function AdminBlogPage() {
    const [posts, setPosts] = useState<BlogPost[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            setLoading(true)
            const res = await api.get('/admin/blog')
            setPosts(res.data)
        } catch (error) {
            console.error('Failed to fetch posts', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this post?')) return
        try {
            await api.delete(`/admin/blog/${id}`)
            fetchPosts()
        } catch (error) {
            console.error('Failed to delete post', error)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Blog Management</h1>
                    <p className="text-muted-foreground">Create and manage your blog posts.</p>
                </div>
                <Link href="/admin/blog/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> New Post
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Posts ({posts.length})</CardTitle>
                    <CardDescription>Manage your articles here.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p>Loading...</p>
                    ) : posts.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            No posts found. Create one to get started.
                        </div>
                    ) : (
                        <div className="divide-y">
                            {posts.map((post) => (
                                <div key={post.id} className="py-4 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold">{post.title}</h3>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span className={`px-2 py-0.5 rounded text-xs ${post.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                                {post.isPublished ? 'Published' : 'Draft'}
                                            </span>
                                            <span>•</span>
                                            <span>{post.category}</span>
                                            <span>•</span>
                                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Link href={`/admin/blog/${post.id}`}>
                                            <Button size="sm" variant="outline">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button size="sm" variant="destructive" onClick={() => handleDelete(post.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
