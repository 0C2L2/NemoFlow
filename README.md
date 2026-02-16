NemoFlow is a robust SaaS application designed to automate Instagram Direct Message (DM) interactions, streamline marketing workflows, and provide actionable analytics for content creators and businesses. 
The system bridges the gap between manual engagement and scalable automation using Meta's Graph API webhooks and a custom logic engine.
The platform relies on a modern, type-safe stack: **NestJS** (Backend) for scalable micro-services architecture and **Next.js** (Frontend) for a responsive, SEO-optimized user interface, backed by **PostgreSQL** and **Prisma ORM**.

## Outcome
The current system (MVP) is fully functional in a local environment:
*   ✅ **Authentication**: Secure Login/Register with JWT and Role-based redirection.
*   ✅ **Automation**: Users can create, edit, and test keyword-response flows.
*   ✅ **Billing**: Mock payment flow implemented with plan upgrades and strict limit enforcement.
*   ✅ **Admin**: Complete control over users, blogs, and system stats.

## Future Roadmap (What Next?)
We have established a solid foundation. The next phase focuses on production hardiness and AI capabilities:

1.  **Production Deployment:**
    *   Containerize apps via Docker.
    *   Deploy PostgreSQL and Backend to a managed cloud provider (AWS/DigitalOcean).
    *   Deploy Frontend to Vercel/Netlify.
2.  **Meta App Review & Live Launch:**
    *   Submit the application for "Instagram Messaging" permission review.
    *   Switch from the "Simulator" to live Webhook handling for production users.
3.  **AI Integration (Smart Replies):**
    *   Integrate OpenAI/Gemini API to replace static keyword matching with semantic intent detection.
    *   Implement "Sentiment Analysis" for the analytics dashboard.
4.  **Advanced Analytics:**
    *   Implement cron jobs to aggregate daily/weekly engagement stats for faster reporting.
