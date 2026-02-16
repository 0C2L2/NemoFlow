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

interface Competitor {
    id: string
    username: string
    platform: string
    createdAt: string
    user: {
        email: string
    }
}

export default function AdminCompetitorsPage() {
    const [competitors, setCompetitors] = useState<Competitor[]>([])

    useEffect(() => {
        fetchCompetitors()
    }, [])

    const fetchCompetitors = async () => {
        try {
            const { data } = await api.get('/admin/competitors')
            setCompetitors(data)
        } catch (error) {
            console.error('Failed to fetch competitors', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Delete this competitor record?')) return

        try {
            await api.delete(`/admin/competitors/${id}`)
            setCompetitors(competitors.filter(c => c.id !== id))
        } catch (error) {
            console.error('Failed to delete competitor', error)
            alert('Failed to delete competitor')
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Competitor Tracking</h1>
                <Badge variant="outline">{competitors.length} Competitors</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Competitor Username</TableHead>
                            <TableHead>Platform</TableHead>
                            <TableHead>Tracked By (User)</TableHead>
                            <TableHead>Added On</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {competitors.map((comp) => (
                            <TableRow key={comp.id}>
                                <TableCell className="font-medium">@{comp.username}</TableCell>
                                <TableCell>{comp.platform}</TableCell>
                                <TableCell>{comp.user.email}</TableCell>
                                <TableCell>{formatDate(comp.createdAt)}</TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => handleDelete(comp.id)}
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
