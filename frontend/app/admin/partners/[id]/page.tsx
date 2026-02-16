'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface PartnerForm {
    name: string
    logoUrl: string
    websiteUrl: string
}

const initialForm: PartnerForm = {
    name: '',
    logoUrl: '',
    websiteUrl: '',
}

export default function PartnerEditorPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const isNew = params.id === 'new'
    const [loading, setLoading] = useState(!isNew)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState<PartnerForm>(initialForm)

    useEffect(() => {
        if (!isNew) {
            fetchPartner()
        }
    }, [params.id])

    const fetchPartner = async () => {
        try {
            const res = await api.get(`/admin/partners/${params.id}`)
            setFormData({
                name: res.data.name,
                logoUrl: res.data.logoUrl,
                websiteUrl: res.data.websiteUrl || '',
            })
        } catch (error) {
            console.error('Failed to fetch partner', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            if (isNew) {
                await api.post('/admin/partners', formData)
            } else {
                await api.patch(`/admin/partners/${params.id}`, formData)
            }
            router.push('/admin/partners')
        } catch (error) {
            console.error('Failed to save partner', error)
            alert('Failed to save partner')
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/admin/partners">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{isNew ? 'New Partner' : 'Edit Partner'}</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>Partner Details</CardTitle>
                        <CardDescription>Add a trusted brand.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Brand Name</Label>
                            <Input id="name" required value={formData.name} onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="logoUrl">Logo URL</Label>
                            <Input id="logoUrl" required value={formData.logoUrl} onChange={e => setFormData(prev => ({ ...prev, logoUrl: e.target.value }))} placeholder="https://..." />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="websiteUrl">Website URL (Optional)</Label>
                            <Input id="websiteUrl" value={formData.websiteUrl} onChange={e => setFormData(prev => ({ ...prev, websiteUrl: e.target.value }))} placeholder="https://..." />
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="submit" disabled={saving}>
                                <Save className="mr-2 h-4 w-4" />
                                {saving ? 'Saving...' : 'Save Partner'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    )
}
