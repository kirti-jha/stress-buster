# SereneMind Project Documentation

**SereneMind** is a production-ready MVP for an anonymous mental health support platform. It combines AI-driven empathy with safe, peer-to-peer community support.

---

## 🎯 Project Vision
To provide a secure, anonymous environment where users can express their emotions, log their moods, and connect with both AI and others without fear of judgment.

---

## 🚀 Core Features

### 1. Anonymous Authentication
- No signup required.
- Uses session-based anonymous IDs via HttpOnly cookies.
- Automatically assigns unique pseudonyms (e.g., *"Quiet Willow"*) to every visitor.

### 2. AI Chat Companion
- 1-on-1 private chat with a supportive AI trained on empathetic listening.
- Uses **OpenRouter (gpt-4o-mini)** for high-quality, low-latency responses.
- Crisis detection is built-in to prevent hazardous advice.

### 3. Community Circle
- A public, anonymous feed open to all visitors.
- Users can "Vent" their feelings or share "Encouragements."
- Supportive "Hearts" allow strangers to provide silent validation.

### 4. Direct Anonymous Messaging (Strangers Chat)
- Users can start 1-on-1 private conversations with others from the Community Circle.
- Real-time experience using a polling mechanism.
- Full safety features including blocking and reporting.

### 5. Mood Tracker & Dashboard
- Interactive mood logging with daily notes.
- 7-day trend visualization using `recharts`.
- AI-generated wellness suggestions based on your mood history.

---

## 🛡️ Safety & Security

- **Real-time Crisis Detection**: A keyword-based scanner listens to all messages (AI and Peer). If a crisis is detected, users are immediately shown a safety modal with helpline info.
- **Moderation**: Community posts are filtered before being shared publicly.
- **Privacy**: No Personal Identifiable Information (PII) is collected. All data is tied to an anonymous session.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS.
- **Backend**: Next.js API Routes.
- **Database**: PostgreSQL (Prisma) - *currently configured for local **SQLite** for easy testing.*
- **AI Integration**: OpenRouter SDK.
- **Icons & UI**: Lucide React, Glassmorphism design tokens.

---

## 📂 Project Structure

- `/src/app/api`: Server-side logic for chat, mood, and community.
- `/src/lib`: Core utilities for database, AI, safety, and auth.
- `/src/components`: UI components (Dashboard, Community Feed, Messaging).
- `/prisma`: Database schema and migrations.

---

## 🏗️ Getting Started

1. **Install Dependencies**: `npm install`
2. **Setup Env**: Create a `.env` file with your `OPENAI_API_KEY`.
3. **Init Database**: `npx prisma db push`
4. **Launch**: `npm run dev`

---

*Disclaimer: SereneMind is an AI-powered companion and support platform. It is NOT a replacement for professional therapy.*
