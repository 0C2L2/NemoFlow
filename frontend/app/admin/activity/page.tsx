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
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import api from '@/lib/api'
import { CheckCircle2, AlertCircle } from 'lucide-react'

interface ActivityLog {
    id: string
    status: string
    sentAt: string
    flow?: {
        name: string
        user: {
            email: string
        }
    }
}

export default function AdminActivityPage() {
    const [logs, setLogs] = useState<ActivityLog[]>([])

    useEffect(() => {
        api.get('/admin/activity')
            .then(res => setLogs(res.data))
            .catch(err => console.error(err))
    }, [])

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Global Activity Log</h1>
                <Badge variant="outline">{logs.length} Recent Events</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Status</TableHead>
                            <TableHead>Flow</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Time</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {logs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell>
                                    {log.status === 'SENT' ? (
                                        <div className="flex items-center text-green-600">
                                            <CheckCircle2 className="h-4 w-4 mr-2" />
                                            Sent
                                        </div>
                                    ) : (
                                        <div className="flex items-center text-red-600">
                                            <AlertCircle className="h-4 w-4 mr-2" />
                                            Failed
                                        </div>
                                    )}
                                </TableCell>
                                <TableCell className="font-medium">
                                    {log.flow?.name || 'Unknown Flow'}
                                </TableCell>
                                <TableCell>
                                    {log.flow?.user?.email || 'System'}
                                </TableCell>
                                <TableCell>{formatDate(log.sentAt)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
