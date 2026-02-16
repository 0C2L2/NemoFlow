'use client'

import { useEffect, useState } from 'react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Trash2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import api from '@/lib/api'

interface Post {
    id: string
    platformId: string
    caption: string | null
    mediaUrl: string | null
    createdAt: string
    socialAccount: {
        username: string | null
        platform: string
    }
    _count: {
        comments: number
    }
}

export default function AdminPostsPage() {
    const [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            const { data } = await api.get('/admin/posts')
            setPosts(data)
        } catch (error) {
            console.error('Failed to fetch posts', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this post record? This will also delete related comments/insights.')) return

        try {
            await api.delete(`/admin/posts/${id}`)
            setPosts(posts.filter(p => p.id !== id))
        } catch (error) {
            console.error('Failed to delete post', error)
            alert('Failed to delete post')
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Posts Management</h1>
                <Badge variant="outline">{posts.length} Total Posts</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Platform ID</TableHead>
                            <TableHead>Account</TableHead>
                            <TableHead>Caption</TableHead>
                            <TableHead>Comments</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {posts.map((post) => (
                            <TableRow key={post.id}>
                                <TableCell className="font-medium text-xs break-all max-w-[150px]">
                                    {post.platformId}
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span>@{post.socialAccount.username || 'unknown'}</span>
                                        <Badge variant="secondary" className="w-fit text-[10px]">
                                            {post.socialAccount.platform}
                                        </Badge>
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-[300px] truncate" title={post.caption || ''}>
                                    {post.caption || <span className="text-muted-foreground italic">No caption</span>}
                                </TableCell>
                                <TableCell>{post._count.comments}</TableCell>
                                <TableCell>{formatDate(post.createdAt)}</TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => handleDelete(post.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
