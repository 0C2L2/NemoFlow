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
import { Input } from '@/components/ui/input'
import { formatDate } from '@/lib/utils'
import api from '@/lib/api'
import Link from 'next/link'
import { Search } from 'lucide-react'

interface User {
    id: string
    name: string
    email: string
    role: string
    status?: string
    tier: string
    plan: string
    createdAt: string
    _count: {
        flows: number
        accounts: number
        transactions: number // Ensure this matches backend response
    }
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([])
    const [search, setSearch] = useState('')

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchUsers()
        }, 300)

        return () => clearTimeout(delayDebounceFn)
    }, [search])

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users', { params: { q: search } })
            setUsers(res.data)
        } catch (err) {
            console.error(err)
        }
    }

    const toggleStatus = async (user: User) => {
        const newStatus = user.status === 'BLOCKED' ? 'ACTIVE' : 'BLOCKED'
        try {
            await api.patch(`/admin/users/${user.id}/status`, { status: newStatus })
            setUsers(users.map(u => u.id === user.id ? { ...u, status: newStatus } : u))
        } catch (error) {
            console.error('Failed to update status', error)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">User Management</h1>
                <Badge variant="outline">{users.length} Users Found</Badge>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-sm">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by name or email..."
                    className="pl-8"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="border rounded-md bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Plan</TableHead>
                            <TableHead>Stats</TableHead>
                            <TableHead>Joined</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">{user.name || 'N/A'}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Badge variant={user.role === 'ADMIN' ? 'destructive' : 'default'}>
                                        {user.role}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={user.status === 'BLOCKED' ? 'secondary' : 'outline'} className={user.status === 'BLOCKED' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700 hover:bg-green-100'}>
                                        {user.status || 'ACTIVE'}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{user.plan || user.tier}</Badge>
                                </TableCell>
                                <TableCell className="text-xs text-muted-foreground">
                                    <div>Flows: {user._count?.flows || 0}</div>
                                    <div>Accs: {user._count?.accounts || 0}</div>
                                </TableCell>
                                <TableCell>{formatDate(user.createdAt)}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Link href={`/admin/users/${user.id}`}>
                                            <Button variant="outline" size="sm">
                                                View
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => toggleStatus(user)}
                                            className={user.status === 'BLOCKED' ? 'text-green-600' : 'text-red-600'}
                                        >
                                            {user.status === 'BLOCKED' ? 'Unblock' : 'Block'}
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
