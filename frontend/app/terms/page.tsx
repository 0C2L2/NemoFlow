import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, ArrowLeft } from 'lucide-react'

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-background">
            {/* Navigation */}
            <Navbar />

            <div className="container py-8">
                <Link href="/" className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Home
                </Link>

                <div className="max-w-3xl mx-auto prose prose-neutral dark:prose-invert">
                    <h1>Terms of Service</h1>
                    <p className="lead">Last updated: January 23, 2026</p>

                    <p>
                        Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Nemo Flow website and service (the "Service") operated by Nemo Flow ("us", "we", or "our").
                    </p>

                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
                    </p>

                    <h2>2. Description of Service</h2>
                    <p>
                        Nemo Flow provides an Instagram automation and analytics platform. The Service allows users to automate direct messages, analyze comments, and monitor competitor activity on Instagram.
                    </p>

                    <h2>3. User Accounts</h2>
                    <p>
                        When you create an account with us, you must provide us with information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
                    </p>
                    <p>
                        You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password.
                    </p>

                    <h2>4. Acceptable Use</h2>
                    <p>
                        You agree not to use the Service to:
                    </p>
                    <ul>
                        <li>Violate any laws or regulations</li>
                        <li>Send spam or unsolicited messages in violation of Instagram's policies</li>
                        <li>Harass, abuse, or harm another person</li>
                        <li>Interfere with or disrupt the Service or servers</li>
                    </ul>
                    <p>
                        We adhere to Instagram's Platform Policy and Terms of Use. Any violation of Instagram's policies through our Service may result in account termination.
                    </p>

                    <h2>5. Subscription and Billing</h2>
                    <p>
                        The Service is billed on a subscription basis. You will be billed in advance on a recurring and periodic basis (such as monthly or annually). Billing cycles are set either on a monthly or annual basis, depending on the type of subscription plan you select when purchasing a Subscription.
                    </p>

                    <h2>6. Cancellation and Refunds</h2>
                    <p>
                        You may cancel your Subscription renewal either through your online account management page or by contacting our customer support team. You will not receive a refund for the fees you already paid for your current subscription period, and you will be able to access the Service until the end of your current subscription period.
                    </p>
                    <p>
                        We offer a 30-day money-back guarantee for new subscriptions.
                    </p>

                    <h2>7. Intellectual Property</h2>
                    <p>
                        The Service and its original content, features, and functionality are and will remain the exclusive property of Nemo Flow and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.
                    </p>

                    <h2>8. Termination</h2>
                    <p>
                        We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                    </p>

                    <h2>9. Limitation of Liability</h2>
                    <p>
                        In no event shall Nemo Flow, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
                    </p>

                    <h2>10. Changes</h2>
                    <p>
                        We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                    </p>

                    <h2>11. Contact Us</h2>
                    <p>
                        If you have any questions about these Terms, please contact us at support@nemoflow.com.
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    )
}
