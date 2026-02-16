'use client'

import { useEffect, useState } from 'react'
import { FlowList } from '@/components/flows/flow-list'
import api from '@/lib/api'
import { Flow } from '@/lib/types'
import { Loader2 } from 'lucide-react'

export default function FlowsPage() {
  const [flows, setFlows] = useState<Flow[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFlows = async () => {
      try {
        const { data } = await api.get('flows')
        setFlows(data)
      } catch (error) {
        console.error('Failed to fetch flows', error)
      } finally {
        setLoading(false)
      }
    }
    fetchFlows()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold tracking-tight">Automation Flows</h1>
        <p className="text-muted-foreground">
          Manage your auto-reply rules and keyword triggers.
        </p>
      </div>

      <FlowList initialFlows={flows} />
    </div>
  )
}
