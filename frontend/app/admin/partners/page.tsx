'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit, Trash2 } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface Partner {
    id: string
    name: string
    logoUrl: string
    websiteUrl: string
    createdAt: string
}

export default function AdminPartnersPage() {
    const [partners, setPartners] = useState<Partner[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchPartners()
    }, [])

    const fetchPartners = async () => {
        try {
            setLoading(true)
            const res = await api.get('/admin/partners')
            setPartners(res.data)
        } catch (error) {
            console.error('Failed to fetch partners', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this partner?')) return
        try {
            await api.delete(`/admin/partners/${id}`)
            fetchPartners()
        } catch (error) {
            console.error('Failed to delete partner', error)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Partners</h1>
                    <p className="text-muted-foreground">Manage the logos displayed on the home page.</p>
                </div>
                <Link href="/admin/partners/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> New Partner
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Partners ({partners.length})</CardTitle>
                    <CardDescription>Trusted brands.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p>Loading...</p>
                    ) : partners.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            No partners found. Add one to get started.
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {partners.map((partner) => (
                                <div key={partner.id} className="border rounded-lg p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <img src={partner.logoUrl} alt={partner.name} className="h-12 w-12 object-contain rounded" />
                                        <div>
                                            <h3 className="font-semibold">{partner.name}</h3>
                                            {partner.websiteUrl && <a href={partner.websiteUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:underline">Website</a>}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Link href={`/admin/partners/${partner.id}`}>
                                            <Button size="sm" variant="ghost">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDelete(partner.id)}>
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
