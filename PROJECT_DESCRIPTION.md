# NemoFlow – SaaS Instagram Automation & Marketing Platform
**Role:** Lead Full-Stack Developer  
**Location:** Remote / Local Development | **Date:** Jan 2026 – Present

## Project Overview
NemoFlow is a robust SaaS application designed to automate Instagram Direct Message (DM) interactions, streamline marketing workflows, and provide actionable analytics for content creators and businesses. The system bridges the gap between manual engagement and scalable automation using Meta's Graph API webhooks and a custom logic engine.

The platform relies on a modern, type-safe stack: **NestJS** (Backend) for scalable micro-services architecture and **Next.js** (Frontend) for a responsive, SEO-optimized user interface, backed by **PostgreSQL** and **Prisma ORM**.

## Role and Key Contributions
As the Lead Developer, I architected the full-stack solution, ensuring secure multi-tenancy, scalable database design, and a seamless user experience using AI tools as Antigravity and ChatGPT in other words I vibecoding this project as of today.

*   **System Architecture:** Designed a modular backend structure isolating Authentication, Content Management, and Automation Logic to support future micro-services transition.
*   **Automation Engine:** Developed the core logic for the "Flow Builder," allowing users to define keyword-based triggers and automated responses.
*   **Meta Integration:** Implemented secure webhook handling (HMAC verification) to receive real-time Instagram events and process them asynchronously.
*   **Simulation Sandbox:** Created a proprietary **Local Simulator** that mimics Instagram webhook events, enabling users to test their automation flows without waiting for live Meta App Review.
*   **Admin & Security:** Built a comprehensive Admin Dashboard (RBAC) for user management, including "Ban/Unban" logic, plan enforcement, and content moderation.
*   **Subscription Infrastructure:** Integrated a multi-tier subscription system (Free, Lite, Pro, Enterprise) with logic to enforce granular resource limits (e.g., max flows per user).
*   **Frontend UX:** Developed a premium, responsive UI using **Shadcn/UI** and **Tailwind CSS**, featuring dark mode, dynamic tables, and interactive dashboards.

## Technical Challenges and Solutions

### 1. Local Development vs. Webhook Reliance
**Challenge:** Testing Instagram automation requires a public SSL URL (via Ngrok) and improved Meta Developer permissions, which slows down the simplified dev loop.
**Solution:**
*   Built an internal **Simulation Endpoint (`POST /simulate`)**.
*   Developed a frontend "Simulator" widget that sends mock payloads identical to Instagram's structure to the backend.
*   Refactored the `InstagramService` to process both "Real" and "Simulated" events through the same logic pipeline, ensuring 100% logic parity.


### 2. Secure Multi-Tenancy
**Challenge:** Ensuring users can never access or trigger another user's automation flows, especially in a shared SaaS database.
**Solution:**
*   Implemented strict **User Scoping** in all Prisma queries (e.g., `where: { userId }`).
*   Built custom NestJS Guards (`RolesGuard`) to safeguard Admin-only routes.
*   Added middleware to automatically validate that webhook events correspond to the correct user's registered Page ID.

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
