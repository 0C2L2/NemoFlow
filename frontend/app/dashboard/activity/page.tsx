'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MessageSquare, CheckCircle2, XCircle, RefreshCw } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import api from '@/lib/api'

interface ActivityLog {
  id: string
  status: string
  sentAt: string
  flow?: {
    name: string
  }
  commentId?: string
}

export default function ActivityPage() {
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)

  const fetchActivity = async () => {
    setLoading(true)
    try {
      const res = await api.get('/analytics/activity')
      setLogs(res.data)
    } catch (error) {
      console.error('Failed to fetch activity', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchActivity()
  }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Activity Log</h2>
          <p className="text-muted-foreground">
            Recent automated actions taken by your bot
          </p>
        </div>
        <Button variant="outline" onClick={fetchActivity} disabled={loading}>
          <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Message Logs</CardTitle>
          <CardDescription>History of automated replies sent</CardDescription>
        </CardHeader>
        <CardContent>
          {logs.length === 0 && !loading && (
            <div className="text-center py-10 text-muted-foreground">
              No activity recorded yet.
            </div>
          )}
          <div className="space-y-4">
            {logs.map((log) => (
              <div key={log.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {log.status === 'SENT' ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    <span className="font-medium">
                      {log.flow?.name ? `Triggered Flow: ${log.flow.name}` : 'Unknown Action'}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(log.sentAt)}
                  </span>
                </div>
                <div className="text-sm text-muted-foreground flex gap-4">
                  <span>Status: {log.status}</span>
                  <span>ID: {log.id}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

