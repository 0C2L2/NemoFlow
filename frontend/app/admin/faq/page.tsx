'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Edit, Trash2 } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface FaqItem {
    id: string
    question: string
    answer: string
    category: string
    order: number
}

export default function AdminFaqPage() {
    const [faqs, setFaqs] = useState<FaqItem[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchFaqs()
    }, [])

    const fetchFaqs = async () => {
        try {
            setLoading(true)
            const res = await api.get('/admin/faq')
            setFaqs(res.data)
        } catch (error) {
            console.error('Failed to fetch FAQs', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this FAQ?')) return
        try {
            await api.delete(`/admin/faq/${id}`)
            fetchFaqs()
        } catch (error) {
            console.error('Failed to delete FAQ', error)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">FAQ Management</h1>
                    <p className="text-muted-foreground">Manage Frequently Asked Questions.</p>
                </div>
                <Link href="/admin/faq/new">
                    <Button>
                        <Plus className="mr-2 h-4 w-4" /> New FAQ
                    </Button>
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All FAQs ({faqs.length})</CardTitle>
                    <CardDescription>Questions and answers for your customers.</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <p>Loading...</p>
                    ) : faqs.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                            No FAQs found. Add one to get started.
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {faqs.map((faq) => (
                                <div key={faq.id} className="border rounded-lg p-4 flex items-start justify-between">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="px-2 py-0.5 bg-secondary text-secondary-foreground text-xs rounded-full">{faq.category}</span>
                                            <span className="text-xs text-muted-foreground">Order: {faq.order}</span>
                                        </div>
                                        <h3 className="font-semibold mt-1">{faq.question}</h3>
                                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{faq.answer}</p>
                                    </div>
                                    <div className="flex items-center gap-2 ml-4">
                                        <Link href={`/admin/faq/${faq.id}`}>
                                            <Button size="sm" variant="ghost">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </Link>
                                        <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-600 hover:bg-red-50" onClick={() => handleDelete(faq.id)}>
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
