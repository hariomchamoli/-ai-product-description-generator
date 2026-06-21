# 🤖 AI-Powered E-Commerce Product Description Generator

> **Summer Internship Project** — AI-Assisted Full Stack Web Development Domain

A production-ready, full-stack web application that helps **small food processing businesses** generate professional, SEO-friendly e-commerce product descriptions using **Google Gemini AI**.

---

## 🎯 Project Overview

This application solves a real business problem: small food businesses struggle to write compelling product descriptions for platforms like Amazon, Flipkart, Meesho, and their own Shopify stores. AI DescGen generates 3 distinct tones of description in seconds.

### ✨ Generated Tones

| Tone                  | Target Audience              | Style                              |
| --------------------- | ---------------------------- | ---------------------------------- |
| 🌟 **Premium**        | Luxury buyers, gift shoppers | Aspirational, exclusive, artisanal |
| 🌿 **Traditional**    | Heritage-conscious consumers | Nostalgic, authentic, family-story |
| 💪 **Health-Focused** | Wellness seekers, parents    | Nutritional, clean-label, benefits |

---

## 🛠️ Tech Stack

| Layer             | Technology              |
| ----------------- | ----------------------- |
| **Framework**     | Next.js 16 (App Router) |
| **Frontend**      | React 19, TypeScript    |
| **Styling**       | Tailwind CSS v4         |
| **Animations**    | Framer Motion           |
| **Icons**         | Lucide React            |
| **AI**            | Google Gemini 2.0 Flash |
| **Database**      | PostgreSQL              |
| **ORM**           | Drizzle ORM             |
| **Notifications** | React Hot Toast         |
| **PDF Export**    | jsPDF                   |

---

## 🚀 Features

- ✅ **AI Description Generation** — 3 tones generated in parallel via Gemini API
- ✅ **Typing Animation** — Real-time character-by-character reveal effect
- ✅ **Copy to Clipboard** — One-click copy for any description
- ✅ **Export as PDF** — Download beautifully formatted PDF with all 3 tones
- ✅ **Generation History** — PostgreSQL-backed storage of all generations
- ✅ **Save & Bookmark** — Mark favourite descriptions for later
- ✅ **Analytics Dashboard** — Track usage statistics in real time
- ✅ **Dark/Light Theme** — Toggle with preference saved to localStorage
- ✅ **Glassmorphism UI** — Premium SaaS-grade design
- ✅ **Fully Responsive** — Mobile, tablet, and desktop optimized
- ✅ **Toast Notifications** — User-friendly action feedback
- ✅ **Sample Outputs** — 3 pre-built product examples to showcase AI quality

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate/route.ts      # POST — AI description generation
│   │   ├── history/route.ts       # GET  — fetch generation history
│   │   ├── history/[id]/route.ts  # PATCH/DELETE — update/remove record
│   │   ├── analytics/route.ts     # GET  — dashboard statistics
│   │   └── health/route.ts        # GET  — health check
│   ├── globals.css                # Global styles + design system
│   ├── layout.tsx                 # Root layout with providers
│   └── page.tsx                   # Main single-page application
├── components/
│   ├── sections/
│   │   ├── HeroSection.tsx        # Landing hero with stats
│   │   ├── FeaturesSection.tsx    # 12-feature grid
│   │   ├── GeneratorSection.tsx   # Main product input form + output
│   │   ├── SamplesSection.tsx     # Sample AI outputs showcase
│   │   ├── AnalyticsSection.tsx   # Dashboard analytics cards
│   │   └── HistorySection.tsx     # Generation history with search
│   └── ui/
│       ├── Navbar.tsx             # Sticky nav with mobile menu
│       ├── Footer.tsx             # Project info footer
│       └── OutputCard.tsx         # Description card with actions
├── context/
│   └── ThemeContext.tsx           # Dark/light theme context
├── db/
│   ├── index.ts                   # Drizzle client
│   └── schema.ts                  # PostgreSQL table definitions
└── types/
    └── index.ts                   # Shared TypeScript types & constants
```

---

## ⚡ Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- Google Gemini API key (free at [aistudio.google.com](https://aistudio.google.com))

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd ai-descgen
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your values:
# DATABASE_URL=postgresql://user:pass@localhost:5432/your_db
# GEMINI_API_KEY=your_key_here
```

### 3. Push Database Schema

```bash
npx drizzle-kit push
```

### 4. Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

### 5. Build for Production

```bash
npm run build
npm start
```

---

## 🔑 Environment Variables

| Variable               | Required    | Description                  |
| ---------------------- | ----------- | ---------------------------- |
| `DATABASE_URL`         | ✅ Yes      | PostgreSQL connection string |
| `GEMINI_API_KEY`       | ✅ Yes      | Google Gemini API key        |
| `NEXT_PUBLIC_APP_NAME` | ❌ Optional | App display name             |

---

## 🌐 API Endpoints

| Method   | Endpoint            | Description              |
| -------- | ------------------- | ------------------------ |
| `POST`   | `/api/generate`     | Generate AI descriptions |
| `GET`    | `/api/history`      | Fetch generation history |
| `PATCH`  | `/api/history/[id]` | Toggle save status       |
| `DELETE` | `/api/history/[id]` | Delete a record          |
| `GET`    | `/api/analytics`    | Fetch usage statistics   |
| `GET`    | `/api/health`       | Health check             |

### POST `/api/generate` — Request Body

```json
{
  "productName": "Gujarati Masala Mathri",
  "ingredients": "Whole wheat flour, cumin, ajwain, black pepper, oil, salt",
  "weight": "200g",
  "features": "No preservatives, handmade, crispy, traditional recipe",
  "category": "Snacks & Namkeens",
  "tone": "premium"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "generatedOutputs": {
      "premium": "...",
      "traditional": "...",
      "health": "..."
    },
    "charCount": 1200,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## 🗃️ Database Schema

### `product_descriptions` table

| Column              | Type         | Description                      |
| ------------------- | ------------ | -------------------------------- |
| `id`                | UUID         | Primary key                      |
| `product_name`      | VARCHAR(200) | Product name                     |
| `ingredients`       | TEXT         | List of ingredients              |
| `weight`            | VARCHAR(80)  | Pack size / weight               |
| `features`          | TEXT         | Key product features             |
| `category`          | VARCHAR(100) | Product category                 |
| `tone`              | VARCHAR(50)  | Selected tone                    |
| `generated_outputs` | JSONB        | `{premium, traditional, health}` |
| `is_saved`          | BOOLEAN      | User saved flag                  |
| `char_count`        | INTEGER      | Total characters generated       |
| `created_at`        | TIMESTAMP    | Creation time                    |

---

## 🚀 Deployment Guide

### Vercel (Frontend + Backend)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel deploy --prod

# Set environment variables in Vercel dashboard:
# DATABASE_URL, GEMINI_API_KEY
```

### Railway (PostgreSQL)

1. Create a new Railway project
2. Add PostgreSQL plugin
3. Copy `DATABASE_URL` to your Vercel env vars

### Render (Alternative Backend)

If deploying backend separately:

1. Create a new Web Service on Render
2. Set build command: `npm run build`
3. Set start command: `npm start`
4. Add environment variables

---

## 📸 Screenshots

The application features:

- **Hero Section** — Animated stats, CTA buttons, floating tone badges
- **Features Grid** — 12 feature cards with gradient icons
- **Generator Form** — Clean input form with tone selector
- **Output Cards** — Typing animation, copy/save/PDF export buttons
- **Sample Outputs** — Pre-built examples for 3 products × 3 tones
- **Analytics Dashboard** — Real-time stat cards + recent generations list
- **History Section** — Searchable, filterable generation history

---

## 🎓 About This Project

This project was built as part of the **Summer Internship Program** under the domain of **AI-Assisted Full Stack Web Development**.

**Key learnings demonstrated:**

- Full-stack Next.js App Router architecture
- AI API integration (Google Gemini)
- Database design with Drizzle ORM + PostgreSQL
- Modern UI/UX with glassmorphism design
- TypeScript type safety across the stack
- Responsive design and accessibility
- Production build optimization

---

## 📝 License

MIT — Feel free to use for educational and personal projects.

---

_Built with ❤️ using Next.js, PostgreSQL & Google Gemini AI_
