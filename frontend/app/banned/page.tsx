'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ShieldAlert } from 'lucide-react'
import Link from 'next/link'
import api from '@/lib/api'

export default function BannedPage() {
    const [email, setEmail] = useState('')
    const [reason, setReason] = useState('')
    const [status, setStatus] = useState<'IDLE' | 'LOADING' | 'SUCCESS' | 'ERROR'>('IDLE')
    const [message, setMessage] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('LOADING')
        try {
            const res = await api.post('/appeals/submit', { email, reason })
            setStatus('SUCCESS')
            setMessage(res.data.message || 'Appeal submitted successfully.')
        } catch (error: any) {
            setStatus('ERROR')
            setMessage(error.response?.data?.message || 'Failed to submit appeal. Ensure email is correct and blocked.')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <Card className="w-full max-w-md shadow-lg border-red-200">
                <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                        <div className="p-3 bg-red-100 rounded-full">
                            <ShieldAlert className="h-10 w-10 text-red-600" />
                        </div>
                    </div>
                    <CardTitle className="text-2xl text-red-600">Account Blocked</CardTitle>
                    <CardDescription>
                        Your account has been suspended by an administrator due to a violation of our terms or suspicious activity.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {status === 'SUCCESS' ? (
                        <div className="text-center space-y-4">
                            <p className="text-green-600 font-medium">{message}</p>
                            <p className="text-sm text-slate-500">
                                Our team will review your appeal. If approved, you will regain access to your account.
                            </p>
                            <Link href="/login">
                                <Button variant="outline" className="mt-4">Back to Login</Button>
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your registered email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="reason">Appeal Reason</Label>
                                <Textarea
                                    id="reason"
                                    placeholder="Explain why your account should be unblocked..."
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    required
                                    className="min-h-[100px]"
                                />
                            </div>
                            {status === 'ERROR' && (
                                <p className="text-sm text-red-500">{message}</p>
                            )}
                            <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={status === 'LOADING'}>
                                {status === 'LOADING' ? 'Submitting...' : 'Submit Appeal'}
                            </Button>
                        </form>
                    )}
                </CardContent>
                {status !== 'SUCCESS' && (
                    <CardFooter className="justify-center">
                        <Link href="/" className="text-sm text-slate-500 hover:underline">
                            Return to Home
                        </Link>
                    </CardFooter>
                )}
            </Card>
        </div>
    )
}
