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
import { Instagram, Facebook } from 'lucide-react'

interface SocialAccount {
    id: string
    platform: string
    username: string | null
    createdAt: string
    user: {
        email: string
        name: string | null
    }
}

export default function AdminSocialPage() {
    const [accounts, setAccounts] = useState<SocialAccount[]>([])

    useEffect(() => {
        api.get('/admin/social')
            .then(res => setAccounts(res.data))
            .catch(err => console.error(err))
    }, [])

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Connected Social Accounts</h1>
                <Badge variant="outline">{accounts.length} Total Accounts</Badge>
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Platform</TableHead>
                            <TableHead>Username</TableHead>
                            <TableHead>Owner</TableHead>
                            <TableHead>Connected At</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {accounts.map((account) => (
                            <TableRow key={account.id}>
                                <TableCell>
                                    <div className="flex items-center">
                                        {account.platform === 'INSTAGRAM' ? (
                                            <Instagram className="h-4 w-4 mr-2 text-pink-600" />
                                        ) : (
                                            <Facebook className="h-4 w-4 mr-2 text-blue-600" />
                                        )}
                                        {account.platform}
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium">@{account.username || 'unknown'}</TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span>{account.user.name || 'Unknown'}</span>
                                        <span className="text-xs text-muted-foreground">{account.user.email}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{formatDate(account.createdAt)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
