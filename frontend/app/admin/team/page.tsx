'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit, Trash2 } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface TeamMember {
    id: string
    name: string
    role: string
    avatarUrl: string
}

export default function AdminTeamPage() {
    const [members, setMembers] = useState<TeamMember[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchMembers()
    }, [])

    const fetchMembers = async () => {
        try {
            setLoading(true)
            const res = await api.get('/admin/team')
            setMembers(res.data)
        } catch (error) {
            console.error('Failed to fetch team members', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this member?')) return
        try {
            await api.delete(`/admin/team/${id}`)
            fetchMembers()
        } catch (error) {
            console.error('Failed to delete member', error)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
                    <p className="text-muted-foreground">Manage the team members displayed on the About page.</p>
                </div>
                <Link href="/admin/team/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> New Member
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Team Members ({members.length})</CardTitle>
                    <CardDescription>Your awesome team.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p>Loading...</p>
                    ) : members.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            No team members found. Add one to get started.
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {members.map((member) => (
                                <div key={member.id} className="border rounded-lg p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        {member.avatarUrl ? (
                                            <img src={member.avatarUrl} alt={member.name} className="h-12 w-12 object-cover rounded-full" />
                                        ) : (
                                            <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-bold">
                                                {member.name.charAt(0)}
                                            </div>
                                        )}
                                        <div>
                                            <h3 className="font-semibold">{member.name}</h3>
                                            <p className="text-sm text-muted-foreground">{member.role}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Link href={`/admin/team/${member.id}`}>
                                            <Button size="sm" variant="ghost">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDelete(member.id)}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
