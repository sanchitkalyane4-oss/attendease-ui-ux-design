# Sanchit Kalyane – Developer Portfolio

Personal developer portfolio for **Sanchit Kalyane**, B.Tech Computer Science Engineering (AI & ML) student at REVA University, Bengaluru.

## Tech Stack

- **Framework**: Next.js 15 (App Router) & React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: Motion (`motion/react`)

## Project Structure

```text
app/
  api/
    contact/route.ts     # Contact form validation & optional Resend delivery
    resume/route.ts      # Checks if resume PDF exists in public/resume/
  globals.css            # Global dark-navy theme & Tailwind CSS v4 setup
  icon.svg               # Custom SK SVG favicon
  layout.tsx             # SEO metadata, Google Fonts, Schema.org JSON-LD
  page.tsx               # Home page Server Component
components/
  AboutEducationSection.tsx
  CertificationsSection.tsx
  ContactSection.tsx
  Footer.tsx
  HeroSection.tsx
  Navbar.tsx
  PortfolioClient.tsx
  ProjectsSection.tsx
  ResumeSection.tsx
  ScrollToTopButton.tsx
  SkillsSection.tsx
  portfolio-images.ts    # Static image asset map
data/
  certifications.ts      # Editable certification titles and PDF links
  profile.ts             # Name, role, bio, education, and social links
  projects.ts            # Editable project descriptions, tech stack, and URLs
  skills.ts              # Categorized skills (progress-free)
lib/
  portfolio-logic.ts     # Pure project filter & contact validation helpers
  portfolio-logic.test.ts
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. Run unit tests, linting, and production build:
   ```bash
   npx tsx --test lib/portfolio-logic.test.ts
   npm run lint
   npm run build
   ```

## Personalizing Content & Assets

- **Projects (`data/projects.ts`)**: Replace the editable placeholder descriptions with your final summaries and populate `githubUrl` and `liveDemoUrl` when repositories and live deployments are ready.
- **Certifications (`data/certifications.ts`)**: Place your certificate PDFs in `public/certificates/` and update `title`, `note`, and `pdfUrl`.
- **Resume PDF**: Place your actual PDF at `public/resume/Sanchit-Kalyane-Resume.pdf`. The application automatically detects it and enables direct preview and download.
- **Contact Form Delivery (Optional)**: Copy `.env.example` to `.env.local` and set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` to enable direct server-side email delivery. When unconfigured, the form validates input and provides a pre-filled `mailto:` fallback.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Optionally configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `APP_URL` in Vercel Environment Variables.
4. Deploy with the default Next.js build command (`npm run build`).
