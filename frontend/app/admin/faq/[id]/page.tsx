'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Save } from 'lucide-react'
import api from '@/lib/api'
import Link from 'next/link'

interface FaqForm {
    question: string
    answer: string
    category: string
    order: number
}

const initialForm: FaqForm = {
    question: '',
    answer: '',
    category: 'General',
    order: 0,
}

const categories = ['General', 'Pricing', 'Services', 'Technical']

export default function FaqEditorPage({ params }: { params: { id: string } }) {
    const router = useRouter()
    const isNew = params.id === 'new'
    const [loading, setLoading] = useState(!isNew)
    const [saving, setSaving] = useState(false)
    const [formData, setFormData] = useState<FaqForm>(initialForm)

    useEffect(() => {
        if (!isNew) {
            fetchFaq()
        }
    }, [params.id])

    const fetchFaq = async () => {
        try {
            const res = await api.get(`/admin/faq/${params.id}`)
            setFormData({
                question: res.data.question,
                answer: res.data.answer,
                category: res.data.category,
                order: res.data.order,
            })
        } catch (error) {
            console.error('Failed to fetch FAQ', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            const payload = {
                ...formData,
                order: Number(formData.order) // Ensure number
            }
            if (isNew) {
                await api.post('/admin/faq', payload)
            } else {
                await api.patch(`/admin/faq/${params.id}`, payload)
            }
            router.push('/admin/faq')
        } catch (error) {
            console.error('Failed to save FAQ', error)
            alert('Failed to save FAQ')
        } finally {
            setSaving(false)
        }
    }

    if (loading) return <div className="p-8">Loading...</div>

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center gap-4">
                <Link href="/admin/faq">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{isNew ? 'New FAQ' : 'Edit FAQ'}</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <Card>
                    <CardHeader>
                        <CardTitle>FAQ Details</CardTitle>
                        <CardDescription>Answer common questions.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="question">Question</Label>
                            <Input id="question" required value={formData.question} onChange={e => setFormData(prev => ({ ...prev, question: e.target.value }))} />
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                                <Label htmlFor="category">Category</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(val) => setFormData(prev => ({ ...prev, category: val }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="order">Display Order (optional)</Label>
                                <Input id="order" type="number" value={formData.order} onChange={e => setFormData(prev => ({ ...prev, order: Number(e.target.value) }))} />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="answer">Answer</Label>
                            <Textarea id="answer" required className="h-32" value={formData.answer} onChange={e => setFormData(prev => ({ ...prev, answer: e.target.value }))} />
                        </div>

                        <div className="flex justify-end pt-4">
                            <Button type="submit" disabled={saving}>
                                <Save className="mr-2 h-4 w-4" />
                                {saving ? 'Saving...' : 'Save FAQ'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </form>
        </div>
    )
}
