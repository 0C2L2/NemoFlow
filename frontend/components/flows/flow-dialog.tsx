'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import api from '@/lib/api'
import { Flow } from '@/lib/types'

interface FlowDialogProps {
    children?: React.ReactNode
    open: boolean
    onOpenChange: (open: boolean) => void
    onSuccess: (flow: Flow) => void
    flowToEdit?: Flow | null
}

export function FlowDialog({ children, open, onOpenChange, onSuccess, flowToEdit }: FlowDialogProps) {
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        keywords: '',
        responseMessage: '',
    })

    // Populate form when flowToEdit changes or dialog opens
    useEffect(() => {
        if (open && flowToEdit) {
            setFormData({
                name: flowToEdit.name,
                keywords: flowToEdit.keywords.join(', '),
                responseMessage: flowToEdit.responseMessage,
            })
        } else if (open && !flowToEdit) {
            setFormData({ name: '', keywords: '', responseMessage: '' })
        }
    }, [open, flowToEdit])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const keywordsArray = formData.keywords.split(',').map(k => k.trim()).filter(k => k.length > 0)

            let data;
            if (flowToEdit) {
                // Update existing flow
                const response = await api.patch(`flows/${flowToEdit.id}`, {
                    name: formData.name,
                    keywords: keywordsArray,
                    responseMessage: formData.responseMessage,
                })
                data = response.data
            } else {
                // Create new flow
                const response = await api.post('flows', {
                    name: formData.name,
                    keywords: keywordsArray,
                    responseMessage: formData.responseMessage,
                    triggerType: 'KEYWORD',
                })
                data = response.data
            }

            onSuccess(data)
            onOpenChange(false)
        } catch (error) {
            console.error('Failed to save flow', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleSubmit}>
                    <DialogHeader>
                        <DialogTitle>{flowToEdit ? 'Edit Flow' : 'Create New Flow'}</DialogTitle>
                        <DialogDescription>
                            {flowToEdit ? 'Update your automation rule below.' : 'Set up automation rules to reply to comments.'}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <Label htmlFor="name">Flow Name</Label>
                            <Input
                                id="name"
                                placeholder="e.g. Price Inquiry"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="keywords">Keywords (comma separated)</Label>
                            <Input
                                id="keywords"
                                placeholder="price, cost, how much"
                                required
                                value={formData.keywords}
                                onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="response">Auto-Reply Message</Label>
                            <Textarea
                                id="response"
                                placeholder="Hey! Passing you the details in DM..."
                                required
                                value={formData.responseMessage}
                                onChange={(e) => setFormData({ ...formData, responseMessage: e.target.value })}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Saving...' : (flowToEdit ? 'Save Changes' : 'Create Flow')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
