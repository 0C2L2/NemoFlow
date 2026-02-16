# 🎨 Nemo Flow - Complete Website Plan

## 📋 Overview
This document outlines the complete website structure, pages, design system, and content strategy for Nemo Flow - a Social Media Intelligence Platform that helps businesses automate engagement and discover customer insights (starting with Instagram, extending to multiple platforms).

## 🎯 Website Goals
1. **Convert visitors to registered users** (Primary goal)
2. **Establish credibility** (Showcase expertise, case studies, team)
3. **Educate potential customers** (Blog, resources, guides)
4. **Build trust** (About page, team, testimonials)
5. **Support existing customers** (Help center, contact)

## 🔐 Authentication Model

### Primary Authentication: Nemo Flow Platform
- **Own user database**: Users register with email/password
- **User management**: Complete user list and management system
- **Account system**: Each user has a Nemo Flow account
- **Multi-platform support**: Users can connect multiple external accounts

### Secondary: Platform Integrations
- **Connected Services**: Instagram, Facebook, etc. are connected AFTER registration
- **OAuth connections**: Done in Dashboard → Settings → Connected Services
- **Not primary auth**: External platforms are integrations, not authentication methods
- **Multiple connections**: Users can connect multiple Instagram accounts (Enterprise plan)

### User Flow:
1. User registers on Nemo Flow (email/password) → Creates Nemo Flow account
2. User verifies email
3. User logs in to Nemo Flow dashboard
4. User goes to Settings → Connected Services
5. User connects Instagram Business account (OAuth)
6. User connects Facebook page (if needed for Instagram)
7. User can now use all features with connected accounts

---

## 📄 Page Structure

### 1. **Homepage** (`/`)
**Purpose**: First impression, value proposition, conversion

**Sections**:
- Hero Section
  - Headline: "Turn Instagram Comments Into Customer Insights"
  - Subheadline: "Auto-DM responders and AI-powered demand analysis for Instagram"
  - CTA: "Start Free Trial" (primary), "Watch Demo" (secondary)
  - Hero image/video: Dashboard screenshot or animated demo
  
- Problem Statement
  - "Wasting hours reading Instagram comments?"
  - "Missing critical customer insights?"
  - "Competitors getting ahead?"
  
- Solution Overview
  - 3 main features with icons:
    1. Auto-DM Responders (instant ROI)
    2. AI Demand Analysis (strategic value)
    3. Competitor Monitoring (competitive advantage)
  
- How It Works (3-step process)
  1. Connect your Instagram account
  2. Set up auto-DM flows
  3. Get AI insights delivered weekly
  
- Social Proof
  - Customer logos (if available)
  - Stats: "500+ brands trust Nemo Flow"
  - Testimonial carousel
  
- Features Grid
  - 6 key features with icons and descriptions
  - Visual cards
  
- Pricing Preview
  - 3 tiers (Lite, Pro, Enterprise)
  - "Starting at $19/mo"
  - CTA: "View Full Pricing"
  
- CTA Section
  - "Ready to transform your Instagram engagement?"
  - "Start your 7-day free trial"
  
- Footer

---

### 2. **About Page** (`/about`)
**Purpose**: Build trust, tell company story, showcase team

**Sections**:
- Hero
  - "We're on a mission to help brands unlock the power of Instagram comments"
  
- Our Story
  - How Nemo Flow was born
  - The problem we saw
  - Our vision
  
- Mission & Values
  - Mission statement
  - Core values (3-4 values)
  - What drives us
  
- Team Section
  - Founder/CEO intro
  - Key team members (if any)
  - "Join our team" CTA
  
- Why Choose Us
  - What makes us different
  - Our approach
  - Commitment to customers
  
- Stats & Milestones
  - Number of customers
  - Comments processed
  - DMs sent
  - Countries served
  
- CTA Section
  - "Ready to join us?"
  - "Start your free trial"

---

### 3. **Services Page** (`/services`)
**Purpose**: Detailed feature breakdown, use cases

**Sections**:
- Hero
  - "Everything you need to master Instagram engagement"
  
- Service Categories
  1. **Auto-DM Automation**
     - Keyword triggers
     - AI intent detection
     - Custom message templates
     - Rate limiting & safety
     - Use cases
     - Screenshots/demo
  
  2. **AI-Powered Insights**
     - Demand categorization
     - Sentiment analysis
     - Misunderstanding detection
     - Trend identification
     - Weekly reports
     - Use cases
     - Screenshots/demo
  
  3. **Competitor Monitoring**
     - Track competitor posts
     - Analyze their engagement
     - Discover trending requests
     - Competitive intelligence
     - Use cases
     - Screenshots/demo
  
  4. **Analytics & Reporting**
     - Real-time dashboard
     - Export to CSV/PDF
     - Email reports
     - Custom date ranges
     - Use cases
  
- Industry Solutions
  - E-commerce brands
  - Cafes & Restaurants
  - Beauty brands
  - Fashion brands
  - Agencies
  
- Integration Options
  - Instagram Business API
  - Webhook support
  - API access (Enterprise)
  
- CTA Section
  - "See it in action"
  - "Start free trial"

---

### 4. **Pricing Page** (`/pricing`)
**Purpose**: Clear pricing, feature comparison, conversion

**Sections**:
- Hero
  - "Simple, transparent pricing"
  - "Start free, upgrade when ready"
  
- Pricing Tiers
  - **Lite** - $19/mo
    - For creators & micro-influencers
    - Feature list
    - CTA: "Start Free Trial"
  
  - **Pro** - $79/mo ⭐ (Most Popular)
    - For businesses & brands
    - Feature list
    - CTA: "Start Free Trial"
    - Badge: "Most Popular"
  
  - **Enterprise** - $299/mo
    - For agencies & large brands
    - Feature list
    - CTA: "Contact Sales"
  
- Feature Comparison Table
  - Side-by-side comparison
  - All features listed
  - Checkmarks/X marks
  
- FAQ Section
  - Common pricing questions
  - Trial information
  - Cancellation policy
  - Refund policy
  
- Testimonials
  - Customer quotes about value
  
- CTA Section
  - "All plans include 7-day free trial"
  - "No credit card required"

---

### 5. **Blog Page** (`/blog`)
**Purpose**: SEO, education, thought leadership

**Sections**:
- Hero
  - "Insights, Tips & Strategies"
  - "Everything you need to master Instagram marketing"
  
- Blog Categories
  - Filters: All, Strategy, Tips, Case Studies, News
  
- Blog Post Grid
  - Featured post (large card)
  - Recent posts (3-column grid)
  - Post cards with:
    - Featured image
    - Category badge
    - Title
    - Excerpt
    - Author & date
    - Read time
  
- Newsletter Signup
  - "Get weekly Instagram marketing tips"
  - Email input
  - Subscribe button
  
- Popular Posts Sidebar
  - Top 5 most read posts
  
- CTA Section
  - "Want to contribute?"
  - "Write for us" link

---

### 6. **Case Studies Page** (`/case-studies`)
**Purpose**: Social proof, ROI demonstration

**Sections**:
- Hero
  - "Real results from real businesses"
  
- Case Study Grid
  - Filter by industry
  - Case study cards:
    - Company logo
    - Industry
    - Challenge
    - Solution
    - Results (with numbers)
    - "Read Full Story" CTA
  
- Featured Case Study
  - Detailed case study with:
    - Company background
    - Challenge
    - How Nemo Flow helped
    - Results (metrics)
    - Testimonial
    - Screenshots
  
- CTA Section
  - "Want to be featured?"
  - "Share your story"

---

### 7. **Team Page** (`/team`)
**Purpose**: Humanize the brand, build trust

**Sections**:
- Hero
  - "Meet the team behind Nemo Flow"
  
- Team Grid
  - Team member cards:
    - Photo
    - Name
    - Role
    - Bio (2-3 sentences)
    - Social links (LinkedIn, Twitter)
  
- Company Culture
  - What it's like to work here
  - Values in action
  
- Open Positions
  - "We're hiring!"
  - List of open roles
  - "View all positions" link
  
- CTA Section
  - "Join our team"
  - "See open positions"

---

### 8. **Contact Page** (`/contact`)
**Purpose**: Support, sales inquiries, partnerships

**Sections**:
- Hero
  - "Get in touch"
  - "We're here to help"
  
- Contact Methods
  - **Support**
    - Email: support@nemoflow.com
    - Response time: "We respond within 24 hours"
    - Help center link
  
  - **Sales**
    - Email: sales@nemoflow.com
    - "Schedule a demo" button
    - Response time: "We respond within 4 hours"
  
  - **Partnerships**
    - Email: partnerships@nemoflow.com
    - "Become a partner" link
  
  - **Press**
    - Email: press@nemoflow.com
    - Press kit download
  
- Contact Form
  - Name
  - Email
  - Subject (dropdown: Support, Sales, Partnership, Other)
  - Message
  - Submit button
  
- Office Location (if applicable)
  - Address
  - Map
  
- Social Media Links
  - Instagram
  - Twitter/X
  - LinkedIn
  - Facebook
  
- FAQ Quick Links
  - Common questions
  - Help center
  - Documentation

---

### 9. **Help Center / Documentation** (`/help`)
**Purpose**: Self-service support, reduce support tickets

**Sections**:
- Search Bar
  - "How can we help you?"
  - Search functionality
  
- Categories
  - Getting Started
  - Account Setup
  - Auto-DM Flows
  - Insights & Analytics
  - Troubleshooting
  - Billing
  
- Popular Articles
  - Top 5 most helpful articles
  
- Article List
  - Articles with:
    - Title
    - Category
    - Last updated
    - Read time
  
- Article Page
  - Full article content
  - Table of contents
  - Related articles
  - "Was this helpful?" feedback
  - "Still need help?" contact link

---

### 10. **Registration Page** (`/register`)
**Purpose**: Create Nemo Flow account (primary authentication)

**Sections**:
- Logo
- "Create your account"
- "Start your 7-day free trial"
- Registration form:
  - Full name (required)
  - Email address (required)
  - Password (with strength indicator, required)
  - Confirm password (required)
  - Company name (optional)
  - Industry/Type (dropdown: E-commerce, Restaurant, Beauty, Fashion, Agency, Other)
  - Terms & conditions checkbox (required)
  - Privacy policy checkbox (required)
  - "Create Account" button
- "Already have an account? Log in" link → `/login`
- Trust signals:
  - "No credit card required"
  - "7-day free trial"
  - "Cancel anytime"
  - "Secure & encrypted"
- Footer links (Privacy, Terms)

**Registration Flow**:
1. User fills registration form
2. Email verification sent
3. User verifies email
4. Redirect to dashboard onboarding
5. **Later**: User connects Instagram/Facebook in Settings/Services (not during registration)

**Important**: Instagram/Facebook connection is done AFTER registration, in the dashboard settings, not during signup.

---

### 11. **Login Page** (`/login`)
**Purpose**: Authenticate existing Nemo Flow users

**Sections**:
- Logo
- "Welcome back"
- Login form:
  - Email address
  - Password
  - "Remember me" checkbox
  - "Forgot password?" link → `/forgot-password`
- "Log in" button
- "New to Nemo Flow? Sign up" link → `/register`
- Trust signals:
  - "Secure login"
  - "Your data is encrypted"
- Footer links (Privacy, Terms)

**Login Flow**:
1. User enters email/password
2. Authenticate with Nemo Flow system
3. Redirect to dashboard
4. User can then connect Instagram/Facebook accounts in Settings

---

### 12. **Email Verification Page** (`/verify-email`)
**Purpose**: Verify user email after registration

**Sections**:
- Logo
- "Verify your email"
- Email icon
- Message: "We've sent a verification link to [email]"
- "Resend verification email" button
- "Change email address" link
- "Already verified? Log in" link → `/login`

---

### 13. **Forgot Password Page** (`/forgot-password`)
**Purpose**: Request password reset

**Sections**:
- Logo
- "Reset your password"
- Form:
  - Email address
  - "Send reset link" button
- "Remember your password? Log in" link → `/login`
- Message: "We'll send you a link to reset your password"

---

### 14. **Reset Password Page** (`/reset-password?token=xxx`)
**Purpose**: Set new password with reset token

**Sections**:
- Logo
- "Set new password"
- Form:
  - New password (with strength indicator)
  - Confirm new password
  - "Reset password" button
- "Back to login" link → `/login`

---

### 15. **Dashboard** (Authenticated)
**Purpose**: Main application interface

**Pages**:
- Dashboard Home (`/dashboard`)
- Flows (`/dashboard/flows`)
- Insights (`/dashboard/insights`)
- Activity (`/dashboard/activity`)
- Settings (`/dashboard/settings`)
  - Profile Settings
  - Account Settings
  - **Connected Services** (Instagram, Facebook, etc.) - Platform integrations
  - Billing & Subscription
  - Notifications
  - Security

**Connected Services Section** (in Settings):
- Purpose: Connect external platform accounts (Instagram, Facebook, etc.)
- Shows:
  - List of available platforms
  - Connection status (Connected/Not Connected)
  - "Connect" button for each platform
  - OAuth flow for each platform
  - Disconnect option
  - Last synced time
  - Account info (username, follower count, etc.)
- Flow:
  1. User clicks "Connect Instagram"
  2. OAuth redirect to Meta/Facebook
  3. User authorizes Nemo Flow
  4. Redirect back to dashboard
  5. Instagram account now connected and ready to use

---

## 🎨 Design System

### Color Palette
**Primary Colors**:
- Primary Blue: `#3B82F6` (Trust, professionalism)
- Primary Dark: `#1E40AF` (Depth, stability)
- Primary Light: `#60A5FA` (Accessibility, highlights)

**Secondary Colors**:
- Success Green: `#10B981` (Positive actions, success states)
- Warning Yellow: `#F59E0B` (Alerts, warnings)
- Error Red: `#EF4444` (Errors, destructive actions)
- Info Blue: `#3B82F6` (Information, links)

**Neutral Colors**:
- Background: `#FFFFFF` (Light mode), `#0F172A` (Dark mode)
- Text Primary: `#1F2937` (Light), `#F9FAFB` (Dark)
- Text Secondary: `#6B7280` (Light), `#9CA3AF` (Dark)
- Borders: `#E5E7EB` (Light), `#374151` (Dark)

### Typography
**Font Family**:
- Headings: Inter (Bold, Semi-bold)
- Body: Inter (Regular, Medium)
- Code: JetBrains Mono

**Font Sizes**:
- H1: 48px (3rem) - Hero headlines
- H2: 36px (2.25rem) - Section titles
- H3: 30px (1.875rem) - Subsection titles
- H4: 24px (1.5rem) - Card titles
- Body Large: 18px (1.125rem)
- Body: 16px (1rem)
- Body Small: 14px (0.875rem)
- Caption: 12px (0.75rem)

### Spacing System
- Base unit: 4px
- Scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96

### Component Library
**Buttons**:
- Primary: Solid blue, white text
- Secondary: Outlined, blue border
- Ghost: Transparent, blue text on hover
- Destructive: Red, for delete actions
- Sizes: Small (32px), Medium (40px), Large (48px)

**Cards**:
- White background
- Subtle shadow
- Rounded corners (8px)
- Padding: 24px

**Forms**:
- Input height: 40px
- Border radius: 6px
- Focus state: Blue ring
- Error state: Red border + message

**Icons**:
- Lucide React icon library
- Size: 16px (small), 20px (medium), 24px (large)
- Color: Inherit from text or use semantic colors

---

## 🧭 Navigation Structure

### Main Navigation (Header)
**Desktop**:
```
Logo | Features | Pricing | Case Studies | Blog | About | Contact | Login | Get Started
```

**Mobile**:
```
Logo | ☰ (Hamburger menu)
```

**Authenticated Navigation**:
```
Logo | Dashboard | Flows | Insights | Activity | Settings | Logout
```

### Footer Navigation
**Columns**:
1. **Product**
   - Features
   - Pricing
   - Case Studies
   - Integrations
   - API Docs

2. **Resources**
   - Blog
   - Help Center
   - Documentation
   - Guides
   - Webinars

3. **Company**
   - About
   - Team
   - Careers
   - Press
   - Partners

4. **Legal**
   - Privacy Policy
   - Terms of Service
   - Cookie Policy
   - GDPR
   - Security

5. **Connect**
   - Contact
   - Twitter
   - LinkedIn
   - Instagram
   - Newsletter

---

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px - 1439px
- **Large Desktop**: 1440px+

### Mobile Considerations
- Hamburger menu for navigation
- Stack cards vertically
- Full-width CTAs
- Touch-friendly buttons (min 44px)
- Simplified hero sections
- Collapsible sections

---

## 🎬 Content Strategy

### Homepage Content
**Headline Options**:
1. "Turn Instagram Comments Into Customer Insights"
2. "Stop Missing Critical Customer Feedback"
3. "Automate Instagram Engagement, Discover Hidden Insights"

**Value Propositions**:
- Save 10+ hours per week
- Discover product ideas from comments
- Never miss a customer question
- Beat competitors with intelligence

### About Page Content
**Story Arc**:
1. The problem we experienced
2. Why existing solutions don't work
3. How we built Nemo Flow
4. Our mission to help businesses
5. Where we're going

### Blog Content Strategy
**Categories**:
1. **Strategy** (30%)
   - Instagram marketing strategies
   - Customer engagement tactics
   - Growth hacks

2. **Tips & Tutorials** (30%)
   - How-to guides
   - Best practices
   - Step-by-step tutorials

3. **Case Studies** (20%)
   - Customer success stories
   - ROI demonstrations
   - Industry-specific examples

4. **News & Updates** (10%)
   - Product updates
   - Industry news
   - Instagram API changes

5. **Thought Leadership** (10%)
   - Industry trends
   - Future predictions
   - Expert opinions

**Publishing Schedule**:
- 2-3 posts per week
- Monday: Strategy/Tips
- Wednesday: Case Study/News
- Friday: Thought Leadership

---

## 🎯 Conversion Optimization

### CTAs Throughout Site
- Primary: "Start Free Trial" (blue button)
- Secondary: "Watch Demo" (outlined button)
- Tertiary: "Learn More" (text link)

### CTA Placement
- Above the fold (hero)
- After value propositions
- End of each section
- Sticky header CTA (on scroll)
- Exit intent popup (optional)

### Trust Signals
- Customer logos
- Testimonials
- Case study results
- Security badges
- Money-back guarantee
- "No credit card required" for trial

---

## 🔍 SEO Strategy

### Target Keywords
**Primary**:
- Instagram auto reply
- Instagram comment automation
- Instagram analytics tool
- Instagram insights
- Instagram DM automation

**Secondary**:
- Instagram marketing tool
- Social media automation
- Customer feedback analysis
- Instagram business tools

### On-Page SEO
- Optimized title tags (50-60 chars)
- Meta descriptions (150-160 chars)
- H1-H6 hierarchy
- Alt text for images
- Internal linking
- Schema markup

### Content SEO
- Blog posts targeting long-tail keywords
- FAQ sections
- How-to guides
- Comparison pages

---

## 📊 Analytics & Tracking

### Key Metrics
- Page views
- Time on page
- Bounce rate
- Conversion rate (trial signups)
- CTA clicks
- Scroll depth
- Form submissions

### Tools
- Google Analytics 4
- Hotjar (heatmaps, recordings)
- PostHog (product analytics)
- Conversion tracking pixels

---

## 🚀 Implementation Priority

### Phase 1: Core Pages (Week 1)
1. ✅ Homepage
2. ✅ Login
3. ✅ Registration
4. ✅ Dashboard (already done)
5. About page
6. Services page
7. Pricing page

### Phase 2: Content Pages (Week 2)
8. Blog listing page
9. Blog post template
10. Case studies page
11. Team page
12. Contact page

### Phase 3: Support & Polish (Week 3)
13. Help center
14. FAQ pages
15. 404 page
16. Legal pages (Privacy, Terms)
17. Email verification page
18. Password reset pages
19. SEO optimization
20. Performance optimization

---

## 📝 Content Checklist

### Each Page Needs:
- [ ] Compelling headline
- [ ] Clear value proposition
- [ ] Relevant images/screenshots
- [ ] CTA buttons
- [ ] Meta title & description
- [ ] Alt text for images
- [ ] Mobile optimization
- [ ] Fast load time (<3s)

---

## 🎨 Visual Assets Needed

### Images
- Hero images (1920x1080)
- Feature screenshots (1200x800)
- Team photos (400x400)
- Customer logos
- Blog post featured images (1200x630)
- Case study images

### Icons
- Feature icons (custom or from Lucide)
- Social media icons
- Status icons (check, warning, error)

### Videos
- Product demo video (2-3 min)
- Customer testimonial videos
- How-it-works animation

---

## ✅ Next Steps

1. **Review this plan** - Make adjustments as needed
2. **Create design mockups** - For key pages (optional)
3. **Write content** - Start with homepage, about, services
4. **Build pages** - Follow priority order
5. **Add content** - Fill in all sections
6. **Optimize** - SEO, performance, mobile
7. **Test** - Cross-browser, devices
8. **Launch** - Deploy to production

---

**Last Updated**: 2024-01-XX
**Status**: Planning Complete - Ready for Implementation
**Next Review**: After Phase 1 completion
