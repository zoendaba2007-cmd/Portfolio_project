# Zoë Ndaba | Portfolio Site

**Live site:** https://portfolio-project-self-eight.vercel.app

A bright, modern portfolio and CV site for recruiters, hiring managers and software teams. It presents my background, skills, projects and case studies and makes it easy to contact me or download my CV.

## What the site is

This Next.js portfolio shows who I am and the junior developer role I am working towards. Visitors can browse my work and evidence of my skills, read project case studies, download my CV and send a message. I sign in to a protected admin area to manage projects and read contact messages.

## Pages

| Page | Route | Purpose |
|---|---|---|
| Home | `/` | Introduction, featured projects, CV and contact links |
| About | `/about` | My background, learning journey and target role |
| Projects | `/projects` | All projects read from Supabase |
| Case study | `/projects/[slug]` | Problem, role, stack, screenshots and links |
| Skills | `/skills` | Skills linked to GitHub and live-site evidence |
| Contact | `/contact` | Honeypotted contact form, email, GitHub and LinkedIn |
| Login / Admin | `/login`, `/admin` | Owner-only sign-in, project CRUD and message inbox |
| Edit project | `/admin/[id]` | Owner-only project editing |

## Tech stack

- Next.js 16 (App Router), React 19 and TypeScript
- Tailwind CSS 4
- Supabase (Postgres, Auth and Row Level Security)
- Vercel deployment
- pnpm

## Running locally

```bash
git clone https://github.com/zoendaba2007-cmd/Portfolio_project.git
cd Portfolio_project
pnpm install
pnpm dev
```

Open http://localhost:3000.

Create `.env.local` in the project root by copying `.env.example`:

```bash
cp .env.example .env.local
```

Available scripts:

```bash
pnpm dev
pnpm lint
pnpm build
pnpm start
```

## Environment variables

Set these in `.env.local` locally and in the Vercel project settings. Never commit their values.

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable (public) key |

No Supabase secret or `service_role` key is used in this project.

## Supabase setup

1. Create a Supabase project and add one user for yourself under **Authentication > Users > Add user**, using auto-confirm.
2. Turn off public sign-ups so no additional account can register.
3. Open `supabase/schema.sql`, replace every `YOUR-USER-UID` placeholder with that user's Auth UID, and run the file in the Supabase SQL Editor.
4. Add the two environment variables and ensure the admin user's email matches `site.email` in `lib/site.ts`.
5. Sign in at `/login`, then manage projects and read messages at `/admin`.

### Tables and policies

| Table | Visitor (not signed in) | Owner |
|---|---|---|
| `projects` | Read only | Read, insert, update and delete |
| `contact_messages` | Insert only | Read and delete |

Write policies check `auth.uid()` against the configured owner UUID rather than accepting every authenticated user. A trigger limits `contact_messages` to five inserts per minute across the table.

### RLS testing

I tested the live Supabase instance on 26 November 2026:

- An anonymous request could read the public `projects` table.
- An anonymous insert into `projects` was rejected with HTTP 401 and an RLS row-level security violation.
- An anonymous request to `contact_messages` returned an empty list; the table remains restricted by RLS.

Owner-in-session and separate-second-user sign-in tests are still to be recorded. No test message was submitted during RLS verification.

## Spam protection

The contact form includes a hidden honeypot field. Submissions that fill it are discarded, and the database trigger described above also rejects traffic after five inserts in one minute.

## SEO and accessibility

- Page-specific titles and descriptions use the Next.js Metadata API and `lib/seo.ts`.
- Open Graph metadata uses the generated `/og` share image and a large-image Twitter card.
- `/sitemap.xml` includes public pages and Supabase project slugs. `/robots.txt` links to the sitemap and disallows `/admin` and `/login`.
- Pages include semantic headings, keyboard-accessible navigation and a skip-to-main-content link.
- The layout and interactive controls use Tailwind responsive styles and visible focus or high-contrast treatments.

### Lighthouse

Live mobile Lighthouse scores have not been measured yet, so no score is claimed.

| Page | Accessibility | SEO |
|---|---:|---:|
| Home | Not measured | Not measured |
| About | Not measured | Not measured |
| Projects | Not measured | Not measured |
| Skills | Not measured | Not measured |
| Contact | Not measured | Not measured |

Screenshots of the supplied wireframes are in [`docs/`](./docs).

## Wireframes

Planning and visual references are in [`docs/`](./docs):

- `wireframe-home.png`
- `wireframe-projects.png`
- `wireframe-contact.png`

Planning decisions are also preserved in the commit history.

## Secrets check

Checked 26 November 2026: no `.env`, service-role key or connection-string match was found in the working tree or repository history for the secret types covered by the check. The root contains an ignored `.env.local`; it was not committed.

## How I used AI

AI assistance was used for implementation support, debugging and documentation, including refining the README and setup instructions. I reviewed and tested the resulting code and database behaviour; I made and can explain the project, design and content decisions, and I wrote or reviewed the portfolio copy and README reflections.

## Known gaps

- Lighthouse has not yet been run against the deployed site.
- The Home page still contains placeholder `[Image]` and achievement card copy that need replacing with real work and outcomes.
- The Contact page welcome text is still placeholder copy.
- The LinkedIn URL in `lib/site.ts` is a placeholder and needs my real profile link.
- Home, Contact and About also contain duplicate or unpolished layout copy that should be cleaned up.
- There is no automated test suite or CI workflow yet.
- Contact messages are stored in the admin inbox, but the site does not send email notifications.
- Screenshots are currently static files in `public/` rather than uploaded through the admin interface.
- The database rate limit is global rather than per visitor.
