'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Loader2, Save, User, Lock, CheckCircle2 } from 'lucide-react'
import api from '@/lib/api'
import { AuthService } from '@/lib/auth'

export default function SettingsPage() {
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [success, setSuccess] = useState('')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    })

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await api.get('/users/me')
                setFormData(prev => ({ ...prev, name: data.name || '', email: data.email }))
            } catch (error) {
                console.error('Failed to fetch profile', error)
            } finally {
                setLoading(false)
            }
        }
        fetchProfile()
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setSuccess('')

        if (formData.password && formData.password !== formData.confirmPassword) {
            alert("Passwords don't match")
            setSaving(false)
            return
        }

        try {
            const updateData: any = { name: formData.name }
            if (formData.password) {
                updateData.password = formData.password
            }

            await api.patch('/users/me', updateData)
            setSuccess('Profile updated successfully')

            // Update local user storage if name changed
            const currentUser = AuthService.getUser()
            if (currentUser) {
                AuthService.setUser({ ...currentUser, name: formData.name })
            }

            // Clear password fields
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }))
        } catch (error) {
            console.error('Failed to update profile', error)
            alert('Failed to update profile')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>
    }

    return (
        <div className="space-y-6 max-w-2xl">
            <div>
                <h1 className="text-3xl font-heading font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your account settings and preferences.</p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <User className="h-5 w-5 text-primary" />
                        <CardTitle>Profile Information</CardTitle>
                    </div>
                    <CardDescription>Update your personal details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" value={formData.email} disabled className="bg-muted" />
                            <p className="text-xs text-muted-foreground">Email cannot be changed.</p>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Enter your name"
                            />
                        </div>

                        <div className="pt-4 border-t mt-4">
                            <div className="flex items-center gap-2 mb-4">
                                <Lock className="h-4 w-4 text-primary" />
                                <h3 className="font-medium">Change Password</h3>
                            </div>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="password">New Password</Label>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="Leave empty to keep current"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirmPassword">Confirm Password</Label>
                                    <Input
                                        id="confirmPassword"
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        placeholder="Confirm new password"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-4 flex items-center justify-between">
                            {success && (
                                <div className="flex items-center text-green-600 text-sm">
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    {success}
                                </div>
                            )}
                            <Button type="submit" disabled={saving} className="ml-auto">
                                {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
