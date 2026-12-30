# CloudWise

## 1. Project Overview
- **Project Name:** CloudWise
- **Student Name:** SARTHAK RAJPUT
- **University Roll Number:** 2500320101011
- **Problem Chosen:** Problem 2 — CloudWise (Cloud Hackathon 2026)
- **Summary:** Cloud service-model, deployment-model, monthly cost, and 24-hour elasticity advisor for ABES startups.

## 2. System Parameters
All hackathon parameters live in **one single config file**: [`src/config/cloudwise.ts`](src/config/cloudwise.ts).

| Parameter | Value |
| --- | --- |
| Target utilisation | `70%` per instance (`0.7`) |
| Minimum instances | `1`, at every hour |
| Scale-up delay | `1 hour` (new instance serves traffic only from the next hour) |
| Billing window | `30 days` (`720 hours`) |
| Reserved IaaS discount | `40%` off, billed for all `720` hours |
| On-premise amortisation | `36 months` (`₹2,40,000 / 36 + ₹3,000/mo`) |

Formula used:
`instances_needed = max(min_instances, ceiling(requests_per_sec ÷ (instance_capacity × target_utilisation)))`

## 3. Technical Architecture

```mermaid
flowchart LR
  User["User / Evaluator Browser"] --> VercelUI["Next.js App Router UI\n(Vercel · PaaS)"]
  VercelUI --> ApiRoutes["Next.js Serverless API Routes\n(Vercel · PaaS / Serverless)"]
  ApiRoutes --> Health["GET /health"]
  ApiRoutes --> Estimate["POST /api/estimate"]
  ApiRoutes --> Scenarios["GET/POST /api/scenarios\nGET/DELETE /api/scenarios/{id}"]
  ApiRoutes --> AiParse["POST /api/ai-parse"]
  Scenarios --> NeonDB[("Neon Postgres\n(Free Tier · DBaaS / PaaS)")]
  AiParse --> Groq["Groq Free API\n(Card-Free · SaaS)"]
```

See also the standalone diagram file: [`public/architecture.svg`](public/architecture.svg).

| Layer | Where It Runs | Service Model | Why |
| --- | --- | --- | --- |
| Frontend (UI) | Vercel Hobby | **PaaS** | Zero-config Next.js builds, global CDN, HTTPS, automatic Git deploys |
| Backend (API) | Vercel Serverless Functions | **PaaS / Serverless** | Stateless API routes (`/health`, `/api/estimate`, `/api/scenarios`, `/api/ai-parse`) that scale to zero when idle |
| Database | Neon Postgres (Free Tier) | **PaaS (DBaaS)** | Serverless PostgreSQL with persistent storage across redeploys; no disk state on app server |
| AI Auto-Fill (Bonus) | Groq Free API | **SaaS** | Card-free OpenAI-compatible LLM API for turning plain-English workload descriptions into structured JSON (auto-discovers active models + deterministic fallback) |
| Source Code & CI | GitHub Public Repo | **SaaS** | Version control, commit history, and automatic Vercel deployment trigger |

## 4. Proof of Zero Cost
- **Vercel Hobby** — Free plan (no card required; pauses at limit, never billed)
- **Neon Free** — Free Postgres tier (1 GB storage, 100 compute-hours, no expiry, no card)
- **Groq Free API** — Card-free LLM tier (switched from Hugging Face because HF required 3D Secure card verification)
- **GitHub Free** — Public repository (no card)

> Confirmation: **No credit/debit card was entered and no paid plan was started on any platform.**

## 5. Scaling to 800 Users
If all 800 students open CloudWise simultaneously:
- **What handles it smoothly:** The Next.js UI is served via Vercel's CDN and stateless API routes (`POST /api/estimate`) compute purely in memory per request, scaling out horizontally with serverless function concurrency.
- **What fails first:** The **Neon Postgres free tier** cold-start wake-up (if sleeping after 5 min idle) and the **Groq free API rate limit** if many users click AI Auto-Fill at once.
- **How elasticity handles it:** Vercel automatically spins up parallel serverless instances for traffic bursts; `@neondatabase/serverless` uses HTTP-based queries (no exhausted long-lived TCP pools); and `/api/ai-parse` gracefully falls back to a fast built-in parser when rate-limited so the app stays usable.

## 6. Setup and API

### Run Locally
```bash
npm install
cp .env.example .env.local
# Fill in ROLL_NO, DATABASE_URL (Neon Postgres), and optional GROQ_API_KEY
npm run dev
```

### Environment Variables (`.env.example`)
| Variable | Required | Description |
| --- | --- | --- |
| `ROLL_NO` | Yes | Your university roll number returned by `GET /health` |
| `PROBLEM_NUMBER` | Yes | Set to `2` for CloudWise |
| `DATABASE_URL` | Yes (for saving/comparing) | Neon Postgres connection string |
| `GROQ_API_KEY` | Optional | Card-free Groq API key for AI workload auto-fill |
| `GROQ_MODEL` | Optional | Default: `llama-3.3-70b-versatile` (auto-discovers active model if needed) |

### API Endpoints

#### `GET /health` (Mandatory)
Returns deployment identity and commit hash:
```json
{ "roll_no": "YOUR_ROLL_NO", "problem": 2, "commit": "a1b2c3d" }
```

#### `POST /api/estimate`
Computes recommendation, 30-day cost breakdown, and 24-hour elasticity simulation.
```json
{
  "name": "Food Delivery",
  "users": 850,
  "trafficCurve": [30,18,10,8,10,20,45,80,110,95,140,290,460,420,230,120,140,240,410,540,580,430,210,90],
  "storageGb": 180,
  "dataOutGb": 620,
  "needsOsControl": false,
  "dataMustStayOnCampus": false
}
```
Returns HTTP `200` with `{ input, parameters, recommendation, cheapestOptionId, chosenIaasVm, chosenReservedVm, costBreakdown, elasticity }`.

#### `GET /api/scenarios` · `POST /api/scenarios`
Lists saved scenarios or saves a new scenario into Neon Postgres (returns shareable `id` for `/scenario/{id}`).

#### `GET /api/scenarios/{id}` · `DELETE /api/scenarios/{id}`
Fetches or deletes a saved scenario by ID.

#### `POST /api/ai-parse` (Bonus)
Accepts `{ "description": "..." }` and returns structured workload fields for auto-filling the form using **Groq Free API** (with built-in smart fallback if no API key is configured or rate-limited).

## 7. Important Links
- **Live Demo:** https://cloudwise-pi-eight.vercel.app/
- **Health Endpoint:** https://cloudwise-pi-eight.vercel.app/health
- **GitHub Repository:** https://github.com/sarthakrajput9548-bit/Cloud-Computing.git
- **Demo Video (2–3 min):** `https://YOUR_UNLISTED_VIDEO_LINK`

## 8. Declaration
This project is my own individual work completed within the 48-hour hackathon window. I understand and can explain every file and make live parameter changes during the viva.
- **AI tools used:** Declared clearly in the submission form.
