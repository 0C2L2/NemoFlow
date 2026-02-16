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

interface Insight {
    id: string
    metricName: string
    value: number
    date: string
    post?: {
        platformId: string
    }
}

export default function AdminInsightsPage() {
    const [insights, setInsights] = useState<Insight[]>([])

    useEffect(() => {
        api.get('/admin/insights')
            .then(res => setInsights(res.data))
            .catch(err => console.error(err))
    }, [])

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Insights Data</h1>
                <Badge variant="outline">{insights.length} Data Points</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Metric</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Related Post ID</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {insights.map((insight) => (
                            <TableRow key={insight.id}>
                                <TableCell className="font-medium">{insight.metricName}</TableCell>
                                <TableCell>{insight.value}</TableCell>
                                <TableCell>{formatDate(insight.date)}</TableCell>
                                <TableCell className="text-xs font-mono">{insight.post?.platformId || 'N/A'}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
