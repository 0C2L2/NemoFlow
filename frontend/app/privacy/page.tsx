import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'
import { Navbar } from '@/components/navbar'
import { MessageSquare, ArrowLeft } from 'lucide-react'

export default function PrivacyPage() {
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
                    <h1>Privacy Policy</h1>
                    <p className="lead">Last updated: January 23, 2026</p>

                    <p>
                        Nemo Flow ("us", "we", or "our") operates the Nemo Flow website and service (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
                    </p>

                    <h2>1. Information Collection and Use</h2>
                    <p>
                        We collect several different types of information for various purposes to provide and improve our Service to you.
                    </p>

                    <h3>Types of Data Collected</h3>
                    <h4>Personal Data</h4>
                    <p>
                        While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
                    </p>
                    <ul>
                        <li>Email address</li>
                        <li>First name and last name</li>
                        <li>Cookies and Usage Data</li>
                    </ul>

                    <h4>Instagram Data</h4>
                    <p>
                        When you connect your Instagram account, we collect and process data in accordance with the Instagram Platform Policy. This includes:
                    </p>
                    <ul>
                        <li>Public profile information</li>
                        <li>Posts and comments on your connected account</li>
                        <li>Direct messages (for automation purposes only)</li>
                    </ul>
                    <p>
                        We do not sell this data to third parties. It is used solely to provide the Service features you have requested.
                    </p>

                    <h2>2. Use of Data</h2>
                    <p>
                        Nemo Flow uses the collected data for various purposes:
                    </p>
                    <ul>
                        <li>To provide and maintain the Service</li>
                        <li>To notify you about changes to our Service</li>
                        <li>To allow you to participate in interactive features of our Service when you choose to do so</li>
                        <li>To provide customer care and support</li>
                        <li>To provide analysis or valuable information so that we can improve the Service</li>
                        <li>To monitor the usage of the Service</li>
                        <li>To detect, prevent and address technical issues</li>
                    </ul>

                    <h2>3. Data Retention</h2>
                    <p>
                        We will retain your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. We will retain and use your Personal Data to the extent necessary to comply with our legal obligations, resolve disputes, and enforce our legal agreements and policies.
                    </p>

                    <h2>4. Transfer of Data</h2>
                    <p>
                        Your information, including Personal Data, may be transferred to — and maintained on — computers located outside of your state, province, country or other governmental jurisdiction where the data protection laws may differ than those from your jurisdiction.
                    </p>

                    <h2>5. Disclosure of Data</h2>
                    <p>
                        Nemo Flow may disclose your Personal Data in the good faith belief that such action is necessary to:
                    </p>
                    <ul>
                        <li>To comply with a legal obligation</li>
                        <li>To protect and defend the rights or property of Nemo Flow</li>
                        <li>To prevent or investigate possible wrongdoing in connection with the Service</li>
                        <li>To protect the personal safety of users of the Service or the public</li>
                        <li>To protect against legal liability</li>
                    </ul>

                    <h2>6. Security of Data</h2>
                    <p>
                        The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
                    </p>

                    <h2>7. Service Providers</h2>
                    <p>
                        We may employ third party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, to perform Service-related services or to assist us in analyzing how our Service is used.
                    </p>

                    <h2>8. Links to Other Sites</h2>
                    <p>
                        Our Service may contain links to other sites that are not operated by us. If you click on a third party link, you will be directed to that third party's site. We strongly advise you to review the Privacy Policy of every site you visit.
                    </p>

                    <h2>9. Children's Privacy</h2>
                    <p>
                        Our Service does not address anyone under the age of 18 ("Children"). We do not knowingly collect personally identifiable information from anyone under the age of 18.
                    </p>

                    <h2>10. Changes to This Privacy Policy</h2>
                    <p>
                        We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "effective date" at the top of this Privacy Policy.
                    </p>

                    <h2>11. Contact Us</h2>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at privacy@nemoflow.com.
                    </p>
                </div>
            </div>

            <Footer />
        </div>
    )
}
