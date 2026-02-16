# 🚀 Nemo Flow - Development Plan

## 📋 Overview
This document outlines the complete development plan for Nemo Flow, an Instagram Intelligence Platform with Auto-DM responders and AI-powered demand analysis.

## 🎯 Development Phases

### Phase 1: MVP - Auto-DM Engine (Weeks 1-3)
**Goal**: Working auto-DM system with keyword triggers

#### Week 1: Foundation
- **Day 1-2**: Project Setup
  - Initialize NestJS backend
  - Set up PostgreSQL + Prisma
  - Configure Meta OAuth
  - Instagram Graph API integration
  - Secure token storage
  
- **Day 3-4**: Webhook Infrastructure
  - Meta webhook receiver endpoint
  - Webhook signature verification
  - Comment event handling
  - Database storage
  - BullMQ queue setup
  
- **Day 5-6**: Auto-DM Engine
  - Keyword matching logic
  - Instagram DM API integration
  - Rate limiting (150 DMs/hour)
  - One DM per user per post rule
  - Message logging
  
- **Day 7**: AI Intent Detection
  - OpenAI API integration
  - Intent classification
  - Queue-based async processing
  - Toggle on/off per flow

#### Week 2: Dashboard UI
- **Day 8-9**: Next.js Setup + Auth
  - Next.js 14 with App Router
  - Tailwind CSS + shadcn/ui
  - Facebook login integration
  - Protected routes
  - User profile display
  
- **Day 10-11**: Flow Builder UI
  - Flow list view
  - Create/edit/delete flows
  - Keyword vs AI intent selection
  - Enable/disable toggle
  - Form validation
  
- **Day 12-13**: Activity Log
  - Recent comments display
  - Sent DMs history
  - Filter by flow
  - Basic statistics
  
- **Day 14**: Polish & Testing
  - Error handling
  - Loading states
  - Empty states
  - Mobile responsive
  - E2E testing

#### Week 3: Beta Testing
- **Day 15-17**: Beta Launch
  - Production deployment
  - 10 beta users
  - Monitoring & bug fixes
  
- **Day 18-21**: Iteration
  - User feedback collection
  - Bug fixes
  - UX improvements

---

### Phase 2: AI Insights (Weeks 4-6)
**Goal**: AI-powered demand analysis and insights

#### Week 4: Comment Analysis Engine
- **Day 22-23**: Data Aggregation
  - Post-level comment fetching
  - Sorting by like count
  - Data preparation for AI
  - Caching (1 hour TTL)
  
- **Day 24-26**: AI Demand Categorization
  - GPT-4o integration
  - Theme categorization
  - Like-weighted importance
  - Summary generation
  - Database storage
  
- **Day 27-28**: Misunderstanding Detection
  - Repeated question detection
  - Confusion pattern analysis
  - Incorrect assumption flags
  - Actionable alerts

#### Week 5: Insights Dashboard
- **Day 29-30**: Post Insights UI
  - Post selector
  - Demand categories cards
  - Misunderstanding alerts
  - Sentiment breakdown chart
  - Top insights summary
  
- **Day 31-32**: Sentiment Analysis
  - Comment classification
  - Percentage breakdown
  - Negative comment highlighting
  - Recharts visualization
  
- **Day 33-34**: Insight Export
  - CSV export
  - PDF report generation
  - Chart images
  - Email report option

#### Week 6: Competitor Monitoring
- **Day 35-37**: Competitor Data Collection
  - Add competitor by handle
  - Public post fetching
  - Comment scraping
  - Daily cron job
  
- **Day 38-39**: Competitor Insights UI
  - Competitor list
  - Trending requests display
  - Common complaints
  - Performance comparison
  
- **Day 40-42**: Polish & Testing
  - E2E testing
  - Performance optimization
  - Bug fixes

---

### Phase 3: Monetization (Weeks 7-8)
**Goal**: Payment system and feature gating

#### Week 7: Pricing & Payments
- **Day 43-44**: Stripe Integration
  - Product creation (Lite, Pro, Enterprise)
  - Checkout flow
  - Webhook handling
  - Account type updates
  
- **Day 45-46**: Feature Gating
  - Tier restrictions
  - Upgrade prompts
  - Paywall implementation
  
- **Day 47-49**: Trial Management
  - 7-day auto-trial
  - Email reminders
  - Auto-downgrade
  - Trial countdown UI

#### Week 8: Launch Preparation
- **Day 50-52**: Email System
  - Weekly insight reports
  - Trial expiration reminders
  - Payment confirmations
  - Feature announcements
  
- **Day 53-54**: Analytics & Monitoring
  - User signup tracking
  - API usage monitoring
  - Error logging (Sentry)
  - Revenue dashboard
  
- **Day 55-56**: Launch Prep
  - Final QA
  - Landing page copy
  - Demo video
  - Launch post

---

## 🏗 Technical Architecture

### Backend Structure
```
backend/
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── prisma/
│   │   ├── prisma.module.ts
│   │   └── prisma.service.ts
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.service.ts
│   │   ├── auth.controller.ts
│   │   ├── strategies/
│   │   │   ├── facebook.strategy.ts
│   │   │   └── jwt.strategy.ts
│   │   ├── guards/
│   │   │   └── jwt-auth.guard.ts
│   │   └── decorators/
│   │       └── current-user.decorator.ts
│   ├── users/
│   │   ├── users.module.ts
│   │   ├── users.service.ts
│   │   └── users.controller.ts
│   ├── instagram/
│   │   ├── instagram.module.ts
│   │   ├── instagram.service.ts
│   │   └── instagram.controller.ts
│   ├── flows/
│   │   ├── flows.module.ts
│   │   ├── flows.service.ts
│   │   └── flows.controller.ts
│   ├── webhooks/
│   │   ├── webhooks.module.ts
│   │   ├── webhooks.service.ts
│   │   └── webhooks.controller.ts
│   ├── insights/
│   │   ├── insights.module.ts
│   │   ├── insights.service.ts
│   │   └── insights.controller.ts
│   ├── queue/
│   │   ├── queue.module.ts
│   │   ├── queue.service.ts
│   │   └── processors/
│   │       ├── analyze-intent.processor.ts
│   │       ├── generate-insights.processor.ts
│   │       └── send-dm.processor.ts
│   └── common/
│       ├── filters/
│       ├── interceptors/
│       └── pipes/
├── prisma/
│   └── schema.prisma
├── test/
├── .env.example
├── package.json
├── tsconfig.json
└── nest-cli.json
```

### Frontend Structure
```
frontend/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx
│   ├── (dashboard)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── flows/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── insights/
│   │   │   └── page.tsx
│   │   └── activity/
│   │       └── page.tsx
│   └── api/
├── components/
│   ├── ui/ (shadcn components)
│   ├── flows/
│   ├── insights/
│   └── activity/
├── lib/
│   ├── api.ts
│   ├── utils.ts
│   └── hooks/
├── public/
├── .env.local.example
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

---

## 📦 Dependencies

### Backend
- `@nestjs/common`, `@nestjs/core` - NestJS framework
- `@nestjs/config` - Configuration management
- `@nestjs/jwt`, `@nestjs/passport` - Authentication
- `@prisma/client`, `prisma` - Database ORM
- `bullmq`, `ioredis` - Queue system
- `openai` - AI integration
- `passport-facebook` - Facebook OAuth
- `axios` - HTTP client
- `class-validator`, `class-transformer` - Validation

### Frontend
- `next` - React framework
- `react`, `react-dom` - React
- `typescript` - TypeScript
- `tailwindcss` - Styling
- `@radix-ui/react-*` - UI primitives (via shadcn)
- `recharts` - Charts
- `@tanstack/react-query` - Data fetching
- `axios` - HTTP client
- `zustand` or `jotai` - State management

---

## 🗄 Database Schema

### Core Tables
1. **users** - User accounts and authentication
2. **flows** - Auto-DM flow configurations
3. **posts** - Instagram posts cache
4. **comments** - Instagram comments
5. **insights** - AI-generated insights
6. **competitors** - Monitored competitors
7. **competitor_insights** - Competitor analysis
8. **messages_sent** - DM log
9. **reports** - Weekly/monthly reports

See `backend/prisma/schema.prisma` for full schema.

---

## 🔐 Authentication Flow

1. User clicks "Login with Facebook"
2. Redirects to Facebook OAuth
3. User grants permissions (Instagram Business)
4. Backend receives access token
5. Fetches Instagram Business account info
6. Stores encrypted token in database
7. Returns JWT to frontend
8. Frontend stores JWT for API calls

---

## 🔄 Webhook Flow

1. Instagram comment created
2. Meta sends webhook to `/webhooks/instagram`
3. Backend verifies signature
4. Stores comment in database
5. Checks active flows for post
6. If keyword match → queue DM job
7. If AI intent → queue analysis job
8. Queue insight generation job
9. Process jobs asynchronously

---

## 📊 Queue Jobs

### analyze-intent
- Input: `{ commentId, flowId }`
- Process: Call OpenAI to detect intent
- Output: Send DM if intent matches

### generate-insights
- Input: `{ postId }`
- Process: Batch analyze all comments
- Output: Store insights in database

### send-dm
- Input: `{ userId, igUserId, message, flowId, commentId }`
- Process: Send DM via Instagram API
- Output: Log result in messages_sent

---

## 🎨 UI Components Needed

### Dashboard
- Account connection status
- Quick stats (DMs sent today, comments processed)
- Recent activity feed
- Quick actions

### Flows
- Flow list with enable/disable toggle
- Flow creation form
- Flow editor
- Flow analytics

### Insights
- Post selector
- Demand categories cards
- Sentiment chart
- Misunderstanding alerts
- Export buttons

### Activity
- Comments list with filters
- DMs sent log
- Statistics charts

---

## 🧪 Testing Strategy

### Unit Tests
- Service methods
- Utility functions
- Queue processors

### Integration Tests
- API endpoints
- Database operations
- Webhook handlers

### E2E Tests
- User registration flow
- Instagram connection
- Flow creation and execution
- DM sending

---

## 🚀 Deployment

### Backend
- **Platform**: Railway or Render
- **Database**: Supabase PostgreSQL
- **Redis**: Upstash
- **Environment**: Production `.env`

### Frontend
- **Platform**: Vercel
- **Environment**: Production `.env.local`

### CI/CD
- GitHub Actions for automated testing
- Auto-deploy on main branch
- Environment variable management

---

## 📝 Development Workflow

1. **Create feature branch**: `git checkout -b feature/flow-builder`
2. **Develop**: Write code, add tests
3. **Test locally**: Run `npm run dev`
4. **Commit**: Follow conventional commits
5. **Push**: `git push origin feature/flow-builder`
6. **PR**: Create pull request
7. **Review**: Code review and approval
8. **Merge**: Merge to main
9. **Deploy**: Auto-deploy to production

---

## 🐛 Error Handling

### Backend
- Global exception filter
- Validation pipes
- Error logging (Sentry)
- User-friendly error messages

### Frontend
- Error boundaries
- Toast notifications
- Loading states
- Retry mechanisms

---

## 📈 Monitoring

### Metrics to Track
- API response times
- Queue job processing times
- Error rates
- User signups
- DM delivery rates
- AI API costs

### Tools
- Sentry (error tracking)
- PostHog/Plausible (analytics)
- UptimeRobot (uptime monitoring)
- Stripe Dashboard (revenue)

---

## 🔒 Security

### Backend
- JWT authentication
- Encrypted access tokens
- Rate limiting
- CORS configuration
- Input validation
- SQL injection prevention (Prisma)

### Frontend
- HTTPS only
- Secure token storage
- XSS prevention
- CSRF protection

---

## 📅 Milestones

### Week 1 End
- ✅ Backend running locally
- ✅ Instagram account connected
- ✅ Comments being captured
- ✅ First DM sent successfully

### Week 2 End
- ✅ Full dashboard UI
- ✅ Flow creation working
- ✅ Activity log visible

### Week 3 End
- ✅ MVP deployed to production
- ✅ 10 beta users testing
- ✅ No critical bugs

### Week 6 End
- ✅ AI insights generating
- ✅ Competitor monitoring working
- ✅ Export features complete

### Week 8 End
- ✅ Payment system live
- ✅ Feature gating implemented
- ✅ Ready for public launch

---

## 🎯 Success Criteria

### MVP (Week 3)
- Can connect Instagram account
- Can create keyword flow
- Can receive auto-DM on comment
- Dashboard shows activity

### Phase 2 (Week 6)
- AI insights generating accurately
- Sentiment analysis working
- Competitor data being collected
- Export features functional

### Phase 3 (Week 8)
- Users can subscribe
- Feature gating working
- Trial system functional
- Ready for launch

---

## 📚 Resources

### Documentation
- [NestJS Docs](https://docs.nestjs.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Instagram Graph API](https://developers.facebook.com/docs/instagram-api)
- [OpenAI API](https://platform.openai.com/docs)

### Tools
- [Meta App Dashboard](https://developers.facebook.com/apps/)
- [Supabase Dashboard](https://app.supabase.com/)
- [Vercel Dashboard](https://vercel.com/dashboard)
- [Railway Dashboard](https://railway.app/)

---

## 🚨 Known Challenges

1. **Instagram API Rate Limits**: 150 DMs/hour max
2. **Webhook Reliability**: Need retry logic
3. **AI Costs**: Batch processing to reduce costs
4. **Token Expiration**: Refresh token handling
5. **Multi-language Support**: Korean market focus

---

## ✅ Next Steps

1. Review this plan
2. Set up development environment
3. Create Meta App for Instagram API
4. Initialize project structure
5. Start Day 1-2 tasks

---

**Last Updated**: 2024-01-XX
**Status**: Planning Phase
**Next Review**: After Week 1 completion
