# SereneMind Mental Health Support MVP

A production-ready, anonymous mental health support platform built with Next.js, Prisma, and OpenAI.

## 🚀 Features

- **Anonymous Authentication**: Session-based anonymity using HttpOnly cookies. No signup required.
- **AI Emotional Support Chat**: Empathetic, supportive AI companion specializing in listening and gentle guidance.
- **Crisis Detection System**: Real-time keyword scanning for high-risk messages with immediate helpline escalations.
- **Mood Tracking**: Log daily moods with notes to visualize emotional trends.
- **Personalized Suggestions**: AI-generated self-help activities based on current mood.
- **Calming Design**: Mobile-first, serene UI utilizing "glassmorphism" and a peaceful color palette.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, TypeScript.
- **Backend**: Next.js API Routes, REST.
- **Database**: PostgreSQL with Prisma ORM.
- **AI**: OpenAI API (GPT-4o-mini).
- **Icons**: Lucide React.
- **Charts**: Recharts.

## 📦 Setup Instructions

1. **Clone the repository** (if you haven't already).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Environment Variables**:
   Copy `.env.example` to `.env` and fill in your details:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `OPENAI_API_KEY`: Your OpenAI API key.
4. **Database Setup**:
   ```bash
   npx prisma db push
   ```
5. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🔐 Safety Disclaimer

**"SereneMind is for emotional support only and is not a substitute for professional mental health care."**

The application includes disclaimers on every page and hardcoded crisis detection logic to provide professional helpline information when high-risk language is detected.

## 📁 Repository Structure

```
src/
├── app/              # App Router pages and API routes
├── components/       # UI Components (Chat, Mood, Dashboard)
├── lib/              # Logic utilities (AI, DB, Crisis, Auth)
├── middleware.ts     # Anonymous session handling
prisma/
└── schema.prisma     # Database models
```
