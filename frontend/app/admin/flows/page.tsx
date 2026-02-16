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

interface AdminFlow {
    id: string
    name: string
    triggerType: string
    isActive: boolean
    createdAt: string
    user: {
        email: string
        name: string | null
    }
    _count: {
        messagesSent: number
    }
}

export default function AdminFlowsPage() {
    const [flows, setFlows] = useState<AdminFlow[]>([])

    useEffect(() => {
        fetchFlows()
    }, [])

    const fetchFlows = async () => {
        try {
            const { data } = await api.get('/admin/flows')
            setFlows(data)
        } catch (error) {
            console.error('Failed to fetch flows', error)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this flow? This is irreversible.')) return

        try {
            await api.delete(`/admin/flows/${id}`)
            setFlows(flows.filter(f => f.id !== id))
        } catch (error) {
            console.error('Failed to delete flow', error)
            alert('Failed to delete flow')
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Flow Management</h1>
                <Badge variant="outline">{flows.length} Total Flows</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Flow Name</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Trigger</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Messages</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {flows.map((flow) => (
                            <TableRow key={flow.id}>
                                <TableCell className="font-medium">{flow.name}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span>{flow.user.name || 'Unknown'}</span>
                                        <span className="text-xs text-muted-foreground">{flow.user.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{flow.triggerType}</Badge>
                                </TableCell>
                                <TableCell>
                                    <div className={`h-2.5 w-2.5 rounded-full ${flow.isActive ? 'bg-green-500' : 'bg-gray-300'}`} />
                                </TableCell>
                                <TableCell>{flow._count.messagesSent}</TableCell>
                                <TableCell>{formatDate(flow.createdAt)}</TableCell>
                                <TableCell className="text-right">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => handleDelete(flow.id)}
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
