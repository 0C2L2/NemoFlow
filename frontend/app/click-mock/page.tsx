'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import api from '@/lib/api'

function ClickMockContent() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const transId = searchParams.get('transId')
    const amount = searchParams.get('amount')

    const [cardNumber, setCardNumber] = useState('')
    const [expiry, setExpiry] = useState('')
    const [loading, setLoading] = useState(false)
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const handlePayment = async () => {
        setLoading(true)
        try {
            // 1. Simulate "Prepare" call from Click Server
            const prepareRes = await api.post('/billing/click/callback', {
                action: 0,
                click_trans_id: `click_${Date.now()}`,
                merchant_trans_id: transId,
                amount: Number(amount),
                error: 0
            })

            const prepareData = prepareRes.data
            if (prepareData.error !== 0) {
                throw new Error(`Prepare Error: ${prepareData.error_note}`)
            }

            // 2. Simulate "Complete" call from Click Server
            const completeRes = await api.post('/billing/click/callback', {
                action: 1,
                click_trans_id: prepareData.click_trans_id,
                merchant_trans_id: transId,
                merchant_prepare_id: prepareData.merchant_prepare_id,
                amount: Number(amount),
                error: 0
            })

            const completeData = completeRes.data
            if (completeData.error !== 0) {
                throw new Error(`Complete Error: ${completeData.error_note}`)
            }

            setStatus('success')
            setTimeout(() => router.push('/dashboard'), 2000)
        } catch (error: any) {
            console.error(error)
            setStatus('error')
            alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    if (!transId || !amount) {
        return <div>Invalid Transaction Parameters</div>
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-50">
            <Card className="w-[400px]">
                <CardHeader className="text-center">
                    <div className="mx-auto bg-blue-500 text-white p-2 rounded-full w-12 h-12 flex items-center justify-center font-bold mb-2">
                        Click
                    </div>
                    <CardTitle>Mock Payment Gateway</CardTitle>
                    <CardDescription>Simulating Click.uz interface</CardDescription>
                    <div className="mt-4 text-2xl font-bold">
                        {Number(amount).toLocaleString()} UZS
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Card Number</Label>
                        <Input placeholder="8600 0000 0000 0000" value={cardNumber} onChange={e => setCardNumber(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label>Expiry</Label>
                        <Input placeholder="MM/YY" value={expiry} onChange={e => setExpiry(e.target.value)} />
                    </div>

                    {status === 'success' ? (
                        <div className="bg-green-100 text-green-700 p-3 rounded text-center font-bold">
                            Payment Successful! Redirecting...
                        </div>
                    ) : (
                        <Button className="w-full bg-blue-600 hover:bg-blue-700" onClick={handlePayment} disabled={loading || !cardNumber}>
                            {loading ? 'Processing...' : 'Pay Now'}
                        </Button>
                    )}

                    <div className="text-xs text-center text-muted-foreground mt-4">
                        Transaction ID: {transId}
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

export default function ClickMockPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ClickMockContent />
        </Suspense>
    )
}
