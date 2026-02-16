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
import { Check, X } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import api from '@/lib/api'

interface Appeal {
    id: string
    reason: string
    status: 'PENDING' | 'APPROVED' | 'REJECTED'
    createdAt: string
    user: {
        email: string
        name: string
        status: string
    }
}

export default function AdminAppealsPage() {
    const [appeals, setAppeals] = useState<Appeal[]>([])

    useEffect(() => {
        fetchAppeals()
    }, [])

    const fetchAppeals = async () => {
        try {
            const { data } = await api.get('/appeals/admin')
            setAppeals(data)
        } catch (error) {
            console.error('Failed to fetch appeals', error)
        }
    }

    const handleAction = async (id: string, status: 'APPROVED' | 'REJECTED') => {
        if (!confirm(`Are you sure you want to ${status} this appeal?`)) return

        try {
            await api.patch(`/appeals/${id}/status`, { status })
            fetchAppeals() // Refresh list
        } catch (error) {
            console.error('Failed to update appeal', error)
            alert('Failed to update appeal status')
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Ban Appeals</h1>
                <Badge variant="outline">{appeals.filter(a => a.status === 'PENDING').length} Pending</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Reason</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Submitted</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {appeals.map((appeal) => (
                            <TableRow key={appeal.id}>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-medium">{appeal.user.email}</span>
                                        <span className="text-xs text-muted-foreground">Status: {appeal.user.status}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-[400px] whitespace-pre-wrap text-sm">
                                    {appeal.reason}
                                </TableCell>
                                <TableCell>
                                    <Badge variant={
                                        appeal.status === 'APPROVED' ? 'default' :
                                            appeal.status === 'REJECTED' ? 'destructive' : 'secondary'
                                    }>
                                        {appeal.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{formatDate(appeal.createdAt)}</TableCell>
                                <TableCell className="text-right">
                                    {appeal.status === 'PENDING' && (
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="border-green-200 hover:bg-green-50 text-green-700"
                                                onClick={() => handleAction(appeal.id, 'APPROVED')}
                                            >
                                                <Check className="h-4 w-4 mr-1" /> Approve
                                            </Button>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                className="border-red-200 hover:bg-red-50 text-red-700"
                                                onClick={() => handleAction(appeal.id, 'REJECTED')}
                                            >
                                                <X className="h-4 w-4 mr-1" /> Reject
                                            </Button>
                                        </div>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                        {appeals.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                                    No appeals found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
