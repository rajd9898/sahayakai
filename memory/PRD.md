# SahayakAI — Product Requirements Document

## Original Problem Statement
Build an AI-Powered Government Benefits Assistant for India (**SahayakAI**) that helps citizens
discover, understand, and apply for government schemes. Solves the problem that millions miss
benefits due to scattered info, confusing eligibility, and hard applications.

## Tech Stack (as built)
- **Frontend**: React 19 + Tailwind + shadcn/ui, react-router-dom v7, react-markdown, recharts, lucide-react
- **Backend**: FastAPI + Motor (async MongoDB) + bcrypt + PyJWT
- **AI**: Gemini 3 Flash (`gemini-3-flash-preview`) via `emergentintegrations` using the Emergent Universal LLM Key
- **Auth**: JWT (email/password + bcrypt), admin role, admin seeded at startup
- **Design**: Custom "Organic & Earthy" theme — Terracotta primary (#E76F51), Indigo secondary (#1E3A8A), Outfit + DM Sans fonts

## User Personas
1. **Citizen** — signs up, completes profile, discovers eligible schemes, uses AI chat, applies via official portals.
2. **Admin** — manages 18+ schemes (CRUD), monitors user stats and top-viewed schemes via analytics dashboard.

## What's Implemented (2026-01)
- ✅ Landing page with hero, "How it works", scheme categories, final CTA
- ✅ Signup / Login (JWT, bcrypt)
- ✅ 3-step onboarding wizard (basic, occupation & income, additional flags)
- ✅ Personalized dashboard: stat cards, eligible schemes, saved schemes, recently viewed
- ✅ Schemes browse page with search + category filter (18 real Indian schemes seeded: PM Kisan, Ayushman Bharat, PMAY-G, NSP scholarships, IGNOAPS, Widow/Disability pensions, Sukanya Samriddhi, MUDRA, Startup India, Mahila Samman, Atal Pension, PM SVANidhi, PMJJBY, PMSBY, Kanyashree, Ladki Bahin, Kanya Sumangala)
- ✅ Scheme detail page: benefits, eligibility, documents checklist, step-by-step application guide, personalized match/gap analysis, official portal link, save button
- ✅ AI Chat assistant with Gemini 3 Flash, RAG over scheme knowledge base, citation chips linking to detail pages, suggestion prompts, markdown rendering
- ✅ Multilingual UI (6 languages, English + Hindi labelled fully; others reuse English fallback; AI responds in user's chosen language)
- ✅ Admin panel: Overview (charts — pie + bar), Schemes CRUD (create/edit/delete via modal), Users list
- ✅ Route protection (login-required + admin-only guards)
- ✅ Recently-viewed tracking, save/unsave schemes

## Core Requirements (static)
1. Discovery of eligible schemes (rule-based engine + AI)
2. Simple-language scheme explanations
3. Step-by-step application guidance
4. Multilingual access
5. Personalized dashboard

## Prioritized Backlog

### P1 (Next iteration)
- **OCR Document Scanner** — upload docs, extract data via Gemini vision to pre-fill forms
- **Notifications** — email/SMS reminders for deadlines & new schemes (Twilio/SendGrid)
- **Full translations** for Bengali/Tamil/Telugu/Marathi labels (currently fallback to EN)
- **Streaming AI responses** via SSE for chat (currently non-streaming)

### P2
- **Application tracking** — save partially-filled applications with status
- **S3 storage** for uploaded documents (currently no upload)
- **Google OAuth login** (Emergent-managed) in addition to email/password
- **Migrate FastAPI startup hooks** to `lifespan` handler
- **CORS** — replace `*` + `credentials=True` with explicit origins in production

### P3
- Voice input for chat (browser Speech API)
- Push notifications (PWA)
- WhatsApp bot integration
- Deep-link to state-specific portals with auto-fill

## Test Credentials
See `/app/memory/test_credentials.md`.

## Testing
- Backend: 21/21 pytest passing (auth, profile, schemes, eligibility engine, dashboard, chat + citations, admin RBAC + CRUD)
- Frontend: All critical E2E flows verified (signup → onboarding → dashboard → schemes → detail → save → chat with citations → language switch → admin panel)
