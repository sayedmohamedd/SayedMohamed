# Sayed Mohamed — Portfolio

I'm a full-stack developer in Cairo. I build complete web products end to end, from the
PostgreSQL schema to the interface, mostly in TypeScript, Next.js and NestJS. I also teach
full-stack JavaScript.

**Live: [sayedmohamed.vercel.app](https://sayedmohamed.vercel.app)**

## What this is

My personal portfolio: a one-page site that introduces me, plus a case-study page for every
project in it. Projects, skills, services and contact links all come from one data file, so
adding a project in one place updates the grid, the case study page, and what the AI
assistant knows about it.

## Stack

- **Next.js 16** (App Router) and **React 19**
- **TypeScript** and **Tailwind CSS**
- **Framer Motion** for the animations, **react-icons** for the icon set
- **react-markdown** with **remark-gfm** to render the assistant's replies
- **Groq** through the **OpenAI SDK** for the assistant
- **Nodemailer** for the contact form
- Deployed on **Vercel**, with Vercel Analytics

## Sections

- **Hero** — who I am, what I build, and the CV download
- **About** — a short profile, the numbers, and contact cards
- **Services** — what I actually do: full-stack product builds, APIs and data, interfaces and
  dashboards, and teaching
- **Skills** — ordered by what I use most; the first twelve show and the rest sit behind a
  "Show more" control
- **Projects** — a grid where every card opens a case study at `/projects/[slug]` with the
  role, the stack, what I built and how it works
- **Contact** — a form, email and phone
- **Navigation** — a side drawer that slides in, on desktop and mobile
- **AI assistant** — a chat widget available on every page

## The AI assistant

It answers questions about my work for recruiters and clients, in English or Egyptian Arabic.
Two files matter:

- **`lib/ai/portfolio-context.ts`** builds the facts the model is allowed to use. Projects,
  skills and services are read from `app/utlis/data.ts` on every request, so the assistant
  cannot drift from what the page shows. The profile block (availability, teaching,
  education, languages, contact details) is written by hand and kept short on purpose.
- **`lib/ai/system-prompt.ts`** holds the rules: answer only from those facts, never invent
  experience, rates, start dates or employers, reply in the visitor's language, and keep
  answers short and shaped for a chat bubble.

`app/api/chat/route.ts` accepts only `user` and `assistant` messages, so a visitor cannot
inject a system prompt, and it caps message length and conversation history. When the model
is unreachable the widget shows a retry instead of failing silently.

## Running it locally

```bash
npm install --legacy-peer-deps   # framer-motion 10 still declares a React 18 peer
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Environment variables are only needed for the features that use them:

| Variable | Used by |
| --- | --- |
| `GROQ_API_KEY` | the assistant. Without it `/api/chat` returns 503 |
| `GROQ_API_MODEL` | optional, model name |
| `GROQ_API_URL` | optional, API base URL |
| `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_RECIEVER` | the contact form (Gmail SMTP) |

## Structure

```
app/
  page.jsx              the one-page site
  projects/[slug]/      case-study pages, generated from the same data
  components/           Navbar (side drawer), Header, About, Services, Skills,
                        Projects, Contact, ChatWidget
  api/chat/             the assistant endpoint
  api/sendmail/         the contact form endpoint
  utlis/data.ts         projects, skills, services and links — the single source of truth
lib/ai/                 the assistant's context, prompt and Groq client
public/                 images, project shots and the CV
```
