'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Save } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface PostForm {
    title: string
    slug: string
    excerpt: string
    content: string
    category: string
    coverImage: string
    author: string
    isPublished: boolean
}

const initialForm: PostForm = {
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Strategy',
    coverImage: '',
    author: 'Nemo Flow Team',
    isPublished: false,
}

const categories = ['Strategy', 'Tips', 'Case Studies', 'News']

export default function BlogEditorPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const isNew = params.id === 'new'
    const [loading, setLoading] = useState(!isNew)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState<PostForm>(initialForm)

    useEffect(() => {
        if (!isNew) {
            fetchPost()
        }
    }, [params.id])

    const fetchPost = async () => {
        try {
            const res = await api.get(`/admin/blog/${params.id}`)
            setFormData({
                title: res.data.title,
                slug: res.data.slug,
                excerpt: res.data.excerpt,
                content: res.data.content,
                category: res.data.category,
                coverImage: res.data.coverImage || '',
                author: res.data.author,
                isPublished: res.data.isPublished,
            })
        } catch (error) {
            console.error('Failed to fetch post', error)
        } finally {
            setLoading(false)
        }
    }

    const generateSlug = (title: string) => {
        return title.toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '')
    }

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value
        // Auto-generate slug only if creating new post or if user hasn't manually edited slug logic (simplified here)
        if (isNew) {
            setFormData(prev => ({ ...prev, title, slug: generateSlug(title) }))
        } else {
            setFormData(prev => ({ ...prev, title }))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            if (isNew) {
                await api.post('/admin/blog', formData)
            } else {
                await api.patch(`/admin/blog/${params.id}`, formData)
            }
            router.push('/admin/blog')
        } catch (error) {
            console.error('Failed to save post', error)
            alert('Failed to save post')
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/admin/blog">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{isNew ? 'New Post' : 'Edit Post'}</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Post Details</CardTitle>
                        <CardDescription>Fill in the content for your blog article.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" required value={formData.title} onChange={handleTitleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug (URL)</Label>
                                <Input id="slug" required value={formData.slug} onChange={e => setFormData(prev => ({ ...prev, slug: e.target.value }))} />
                            </div>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(val) => setFormData(prev => ({ ...prev, category: val }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="author">Author</Label>
                                <Input id="author" required value={formData.author} onChange={e => setFormData(prev => ({ ...prev, author: e.target.value }))} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="coverImage">Cover Image URL</Label>
                            <Input id="coverImage" value={formData.coverImage} onChange={e => setFormData(prev => ({ ...prev, coverImage: e.target.value }))} placeholder="https://..." />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="excerpt">Excerpt (Short Summary)</Label>
                            <Textarea id="excerpt" required className="h-20" value={formData.excerpt} onChange={e => setFormData(prev => ({ ...prev, excerpt: e.target.value }))} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="content">Content (Markdown supported)</Label>
                            <Textarea id="content" required className="h-96 font-mono" value={formData.content} onChange={e => setFormData(prev => ({ ...prev, content: e.target.value }))} />
                        </div>

                        <div className="flex items-center space-x-2">
                            <Switch
                                id="published"
                                checked={formData.isPublished}
                                onCheckedChange={checked => setFormData(prev => ({ ...prev, isPublished: checked }))}
                            />
                            <Label htmlFor="published">Publish immediately</Label>
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="submit" disabled={saving}>
                                <Save className="mr-2 h-4 w-4" />
                                {saving ? 'Saving...' : 'Save Post'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    )
}
