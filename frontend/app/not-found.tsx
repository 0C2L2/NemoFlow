import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { MessageSquare, ArrowRight } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar />

            <main className="flex-1 flex flex-col items-center justify-center container py-24 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                    <MessageSquare className="h-10 w-10 text-muted-foreground" />
                </div>

                <h1 className="mt-6 text-4xl font-heading font-bold tracking-tight sm:text-5xl">
                    Page not found
                </h1>

                <p className="mt-4 text-lg text-muted-foreground max-w-md mx-auto">
                    Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
                </p>

                <div className="mt-8 flex gap-4 justify-center">
                    <Link href="/">
                        <Button size="lg" className="gap-2">
                            Back to Home
                            <ArrowRight className="h-4 w-4" />
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button size="lg" variant="ghost">
                            Contact Support
                        </Button>
                    </Link>
                </div>
            </main>

            <Footer />
        </div>
    )
}
