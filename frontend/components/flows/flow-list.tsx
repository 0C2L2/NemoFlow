'use client'

import { Flow } from '@/lib/types'
import { FlowCard } from './flow-card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { FlowDialog } from './flow-dialog'
import { useState } from 'react'

interface FlowListProps {
    initialFlows: Flow[]
}

export function FlowList({ initialFlows }: FlowListProps) {
    const [flows, setFlows] = useState<Flow[]>(initialFlows)
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    const handleCreate = (newFlow: Flow) => {
        setFlows([newFlow, ...flows])
    }

    const handleDelete = (id: string) => {
        setFlows(flows.filter(f => f.id !== id))
    }

    const handleUpdate = (updatedFlow: Flow) => {
        setFlows(flows.map(f => f.id === updatedFlow.id ? updatedFlow : f))
    }

    if (flows.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-12 text-center rounded-lg border border-dashed">
                <div className="rounded-full bg-muted p-4 mb-4">
                    <Plus className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No flows yet</h3>
                <p className="text-muted-foreground max-w-sm mb-6">
                    Create your first automation flow to start replying to comments automatically.
                </p>
                <FlowDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} onSuccess={handleCreate}>
                    <Button>Create Flow</Button>
                </FlowDialog>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold tracking-tight">Your Flows</h2>
                <FlowDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} onSuccess={handleCreate}>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        New Flow
                    </Button>
                </FlowDialog>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {flows.map(flow => (
                    <FlowCard
                        key={flow.id}
                        flow={flow}
                        onDelete={handleDelete}
                        onUpdate={handleUpdate}
                    />
                ))}
            </div>
        </div>
    )
}
