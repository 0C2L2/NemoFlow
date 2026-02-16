'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import api from '@/lib/api'

interface SimulationResult {
    success: boolean
    matched: boolean
    flowName?: string
    reply?: string
    apiResponse?: any
}

export default function SimulatorPage() {
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [logs, setLogs] = useState<SimulationResult[]>([])

    const handleSimulate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!input.trim()) return

        setLoading(true)
        try {
            const response = await api.post('/instagram/simulate', { text: input })
            setLogs(prev => [response.data, ...prev])
            setInput('')
        } catch (error) {
            console.error('Simulation failed', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Webhook Simulator 🛠️</h1>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Input Area */}
                <Card>
                    <CardHeader>
                        <CardTitle>Test Your Bot</CardTitle>
                        <CardDescription>
                            Simulate an incoming Instagram DM to see how your flows respond.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSimulate} className="flex gap-2">
                            <Input
                                placeholder="Type a message (e.g. 'price', 'hello')"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                            />
                            <Button type="submit" disabled={loading}>
                                {loading ? 'Sending...' : 'Send'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Logs Area */}
                <Card className="h-[500px] flex flex-col">
                    <CardHeader>
                        <CardTitle>Live Logs</CardTitle>
                        <CardDescription>Recent simulation results</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-auto space-y-4">
                        {logs.length === 0 && (
                            <div className="text-center text-muted-foreground py-10">
                                No logs yet. Send a message to test!
                            </div>
                        )}
                        {logs.map((log, i) => (
                            <div key={i} className="rounded-lg border p-4 text-sm bg-muted/50">
                                <div className="flex justify-between mb-2">
                                    <span className="font-semibold">Result</span>
                                    {log.matched ? (
                                        <Badge className="bg-green-500">Matched</Badge>
                                    ) : (
                                        <Badge variant="secondary">No Match</Badge>
                                    )}
                                </div>
                                {log.matched && (
                                    <div className="space-y-1">
                                        <div className="text-xs text-muted-foreground">Flow Triggered:</div>
                                        <div className="font-medium text-blue-600">{log.flowName}</div>
                                        <div className="text-xs text-muted-foreground mt-2">Bot Reply:</div>
                                        <div className="p-2 bg-white rounded border">{log.reply}</div>
                                    </div>
                                )}
                                {!log.matched && (
                                    <div className="text-muted-foreground">
                                        No active flow matched this keyword.
                                    </div>
                                )}
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
