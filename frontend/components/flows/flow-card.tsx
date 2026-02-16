'use client'

import { Flow } from '@/lib/types'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Trash2, Edit } from 'lucide-react'
import { FlowDialog } from './flow-dialog'
import api from '@/lib/api'
import { useState } from 'react'

interface FlowCardProps {
    flow: Flow
    onDelete: (id: string) => void
    onUpdate: (flow: Flow) => void
}

export function FlowCard({ flow, onDelete, onUpdate }: FlowCardProps) {
    const [loading, setLoading] = useState(false)
    const [isEditOpen, setIsEditOpen] = useState(false)

    const toggleActive = async () => {
        try {
            setLoading(true)
            const { data } = await api.patch(`flows/${flow.id}`, {
                isActive: !flow.isActive,
            })
            onUpdate(data)
        } catch (error) {
            console.error('Failed to toggle flow', error)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this flow?')) return
        try {
            setLoading(true)
            await api.delete(`flows/${flow.id}`)
            onDelete(flow.id)
        } catch (error) {
            console.error('Failed to delete flow', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <FlowDialog
                open={isEditOpen}
                onOpenChange={setIsEditOpen}
                onSuccess={onUpdate}
                flowToEdit={flow}
            />

            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-base font-semibold">
                        {flow.name}
                    </CardTitle>
                    <Switch
                        checked={flow.isActive}
                        onCheckedChange={toggleActive}
                        disabled={loading}
                    />
                </CardHeader>
                <CardContent>
                    <div className="space-y-3 mt-3">
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold">Trigger</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                                {flow.keywords.map(k => (
                                    <Badge key={k} variant="secondary" className="text-xs">{k}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <span className="text-xs text-muted-foreground uppercase font-bold">Response</span>
                            <p className="text-sm mt-1 line-clamp-2 text-muted-foreground">
                                {flow.responseMessage}
                            </p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <Button variant="ghost" size="icon" disabled={loading} onClick={() => setIsEditOpen(true)}>
                        <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={handleDelete} disabled={loading}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </>
    )
}
