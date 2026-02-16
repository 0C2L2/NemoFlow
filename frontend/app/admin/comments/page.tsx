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

interface Comment {
    id: string
    text: string
    sentiment?: string
    createdAt: string
    post?: {
        platformId: string
    }
}

export default function AdminCommentsPage() {
    const [comments, setComments] = useState<Comment[]>([])

    useEffect(() => {
        fetchComments()
    }, [])

    const fetchComments = async () => {
        try {
            const { data } = await api.get('/admin/comments')
            setComments(data)
        } catch (error) {
            console.error('Failed to fetch comments', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this comment record?')) return

        try {
            await api.delete(`/admin/comments/${id}`)
            setComments(comments.filter(c => c.id !== id))
        } catch (error) {
            console.error('Failed to delete comment', error)
            alert('Failed to delete comment')
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Comments Management</h1>
                <Badge variant="outline">{comments.length} Recent Comments</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Comment Text</TableHead>
                            <TableHead>Sentiment</TableHead>
                            <TableHead>Post ID</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {comments.map((comment) => (
                            <TableRow key={comment.id}>
                                <TableCell className="max-w-[400px] truncate" title={comment.text}>
                                    {comment.text}
                                </TableCell>
                                <TableCell>
                                    {comment.sentiment ? (
                                        <Badge variant={comment.sentiment === 'POSITIVE' ? 'default' : 'secondary'}>
                                            {comment.sentiment}
                                        </Badge>
                                    ) : (
                                        <span className="text-muted-foreground">-</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-xs font-mono">{comment.post?.platformId || 'Unknown'}</TableCell>
                                <TableCell>{formatDate(comment.createdAt)}</TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => handleDelete(comment.id)}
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
