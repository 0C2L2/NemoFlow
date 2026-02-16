'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface TeamMemberForm {
    name: string
    role: string
    bio: string
    avatarUrl: string
}

const initialForm: TeamMemberForm = {
    name: '',
    role: '',
    bio: '',
    avatarUrl: '',
}

export default function TeamEditorPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const isNew = params.id === 'new'
    const [loading, setLoading] = useState(!isNew)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState<TeamMemberForm>(initialForm)

    useEffect(() => {
        if (!isNew) {
            fetchMember()
        }
    }, [params.id])

    const fetchMember = async () => {
        try {
            const res = await api.get(`/admin/team/${params.id}`)
            setFormData({
                name: res.data.name,
                role: res.data.role,
                bio: res.data.bio,
                avatarUrl: res.data.avatarUrl || '',
            })
        } catch (error) {
            console.error('Failed to fetch team member', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            if (isNew) {
                await api.post('/admin/team', formData)
            } else {
                await api.patch(`/admin/team/${params.id}`, formData)
            }
            router.push('/admin/team')
        } catch (error) {
            console.error('Failed to save team member', error)
            alert('Failed to save team member')
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/admin/team">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{isNew ? 'New Member' : 'Edit Member'}</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Member Details</CardTitle>
                        <CardDescription>Introduce your team member.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" required value={formData.name} onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="role">Role</Label>
                                <Input id="role" required value={formData.role} onChange={e => setFormData(prev => ({ ...prev, role: e.target.value }))} placeholder="e.g. CEO, Developer" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="avatarUrl">Avatar URL</Label>
                            <Input id="avatarUrl" value={formData.avatarUrl} onChange={e => setFormData(prev => ({ ...prev, avatarUrl: e.target.value }))} placeholder="https://..." />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Textarea id="bio" required className="h-32" value={formData.bio} onChange={e => setFormData(prev => ({ ...prev, bio: e.target.value }))} />
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="submit" disabled={saving}>
                                <Save className="mr-2 h-4 w-4" />
                                {saving ? 'Saving...' : 'Save Member'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    )
}
