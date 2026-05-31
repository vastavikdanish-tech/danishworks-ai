# DanishWorks AI

DanishWorks AI is an AI-powered career copilot for students, freelancers, and job seekers.

## Features

- AI career chat with Gemini
- Real job feed with free/public jobs API fallback
- Saved jobs
- Application tracker
- Resume Lab with ATS-style AI review
- AI job match score
- LinkedIn content tools
- Freelancing tools
- Learning roadmap tools
- Career OS tools such as Opportunity Radar and 30-Day Hiring Challenge
- XP, career level, skill score, and dashboard counters

## Local Setup

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```env
GOOGLE_API_KEY=your_google_gemini_api_key_here
```

Run locally:

```bash
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Production Build Check

Before deploying:

```bash
npm run lint
npm run build
```

Both commands should pass.

## Deploy On Vercel

1. Push this project to GitHub.
2. Open Vercel and import the GitHub repository.
3. Framework preset should be Next.js.
4. Add this environment variable in Vercel project settings:

```env
GOOGLE_API_KEY=your_google_gemini_api_key_here
```

5. Deploy.

## Important Notes

- Do not commit `.env.local`.
- The current app stores saved jobs, applications, profile links, and resume text in browser localStorage.
- For a real multi-user public product, the next upgrades should be authentication, database storage, and real resume PDF/DOCX parsing.
- The free jobs source may sometimes return limited results, so the app includes fallback opportunities.

## Next Production Upgrades

- Authentication
- Database
- Real PDF/DOCX resume parsing
- User profiles
- Deployment analytics
- SEO pages
- Email/WhatsApp/Telegram alerts
- Custom domain
