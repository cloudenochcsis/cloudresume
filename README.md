# Enoch Ayivor — Cloud & DevOps Portfolio

[![Deploy to GitHub Pages](https://github.com/cloudenochcsis/cloudresume/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/cloudenochcsis/cloudresume/actions/workflows/deploy-pages.yml)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.2-38B2AC?logo=tailwind-css)
![Jest](https://img.shields.io/badge/Tested%20with-Jest-C21325?logo=jest)
![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222222?logo=githubpages)

The personal portfolio and engineering profile of **Enoch Ayivor**, Cloud & DevOps Engineer and Doctoral Researcher in Information Systems.

Live site: **[https://cloudenochcsis.github.io/cloudresume/](https://cloudenochcsis.github.io/cloudresume/)**

Built with **Next.js 14 (App Router)** as a static export (`output: 'export'`), **TypeScript**, and **Tailwind CSS**, validated by **Jest** and **React Testing Library**, and continuously deployed via **GitHub Actions** to **GitHub Pages**.

---

## Architecture & CI/CD Pipeline

```mermaid
flowchart TD
    subgraph Dev ["Development & Source Control"]
        Push["git push (main / minimalist-portfolio) or workflow_dispatch"]
        Repo["GitHub Repository (cloudenochcsis/cloudresume)"]
        Push --> Repo
    end

    subgraph GHA ["GitHub Actions (.github/workflows/deploy-pages.yml)"]
        direction TB
        Setup["Checkout & Setup Node.js 20 + configure-pages"]
        Install["npm install"]
        Test["npm test (Jest & React Testing Library)"]
        Build["npm run build (Next.js static export to ./out, basePath: /cloudresume)"]
        Upload["Upload Pages Artifact (./out)"]
        Deploy["Deploy to GitHub Pages (github-pages environment)"]

        Setup --> Install --> Test --> Build --> Upload --> Deploy
    end

    subgraph Hosting ["GitHub Pages Edge"]
        Pages["GitHub Pages Static Hosting (HTTPS)"]
        Assets["Pre-rendered HTML, CSS, JS & public/ assets"]
        Pages --> Assets
    end

    subgraph Client ["Visitor"]
        Browser["Visitor Browser (cloudenochcsis.github.io/cloudresume)"]
    end

    Repo -->|"Triggers workflow"| Setup
    Deploy -->|"Publishes ./out"| Pages
    Browser -->|"HTTPS GET"| Pages
```

---

## Technology Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 14 (App Router)** | Static site export (`output: 'export'`) with subpath support (`basePath: '/cloudresume'`) |
| **Language & Styling** | **TypeScript & Tailwind CSS** | Typed components (`src/data/portfolioData.ts`) and minimalist light UI |
| **UI Components** | **React 18 (`src/components/minimalist/`)** | Modular sections for About, Education, Projects, Experience, Certifications, Skills, and Writing |
| **Testing & Linting** | **Jest, React Testing Library & ESLint** | Component, page, and metadata tests plus static analysis |
| **CI/CD & Hosting** | **GitHub Actions & GitHub Pages** | Automated test, build, artifact upload, and zero-server HTTPS hosting |

---

## Active Codebase Structure

The active portfolio rendered at `https://cloudenochcsis.github.io/cloudresume/` lives in the structure below:

```text
cloudresume/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml           # Build, test, export (./out), and deploy to GitHub Pages
├── public/                            # Static assets (profile.png, avatar.svg, icons, manifest)
├── src/
│   ├── app/
│   │   ├── globals.css                # Tailwind CSS base styles & typography rules
│   │   ├── layout.tsx                 # Root HTML layout, Google Fonts, and site metadata
│   │   └── page.tsx                   # Main page composing the minimalist portfolio sections
│   ├── components/
│   │   ├── minimalist/                # Active UI components rendered on the live site
│   │   │   ├── MinimalistNav.tsx
│   │   │   ├── MinimalistAbout.tsx
│   │   │   ├── MinimalistEducation.tsx
│   │   │   ├── MinimalistProjects.tsx
│   │   │   ├── MinimalistExperience.tsx
│   │   │   ├── MinimalistCertifications.tsx
│   │   │   ├── MinimalistSkills.tsx
│   │   │   ├── MinimalistWriting.tsx
│   │   │   └── MinimalistFooter.tsx
│   │   └── __tests__/                 # Jest + React Testing Library component test suites
│   ├── __tests__/                     # Page-level and metadata test suites
│   ├── content/
│   │   └── posts/                     # MDX technical article sources
│   ├── data/
│   │   └── portfolioData.ts           # Typed single source of truth for profile, projects, certs & experience
│   └── setupTests.ts                  # Jest DOM test setup
├── jest.config.js                     # Jest configuration (ts-jest + babel-jest)
├── next.config.mjs                    # Static export & GitHub Pages basePath configuration
├── package.json                       # Dependencies and npm scripts
├── tailwind.config.js                 # Tailwind CSS theme configuration
└── tsconfig.json                      # TypeScript compiler configuration
```

### Legacy Infrastructure & Reference Files

Earlier iterations of this project ran on a DigitalOcean Droplet with a dark-theme UI, CircleCI, Nginx, Docker, and a FastAPI/MongoDB visitor counter. Those files remain in the repository for reference but are **not** executed or served by the active GitHub Pages deployment:

- `api/`, `.circleci/`, `nginx/`, `scripts/`, `Dockerfile`, `docker-compose.yml`
- `docs/architecture.md`, `docs/deployment.md`, and `docs/superpowers/`
- Earlier dark-theme components in `src/components/` (`Hero.tsx`, `About.tsx`, `FeaturedProject.tsx`, `VisitorCounter.tsx`, etc.)

---

## Local Development & Verification

### Prerequisites

- **Node.js** `20.x` (matches `.github/workflows/deploy-pages.yml`)
- **npm**

### Commands

```bash
# Install dependencies
npm install

# Start the Next.js development server (http://localhost:3000)
npm run dev

# Run the Jest test suite
npm test

# Run ESLint
npx eslint .

# Build the static export (writes static site to ./out and ./build)
npm run build
```

To test the GitHub Pages subpath locally:

```bash
NEXT_PUBLIC_BASE_PATH=/cloudresume npm run build
```

---

## Credentials & Links

- **Live Portfolio**: [https://cloudenochcsis.github.io/cloudresume/](https://cloudenochcsis.github.io/cloudresume/)
- **AWS Certified Solutions Architect – Associate**: [Verify on Credly](https://www.credly.com/badges/193050a7-1625-4d8e-b77d-26d2fe8dd1e2/linked_in_profile)
- **HashiCorp Certified: Terraform Associate**: [Verify on Credly](https://www.credly.com/badges/59645601-fc1c-42a8-b95b-4fbf3c499ef6/linked_in_profile)
- **Microsoft Certified: Azure Administrator Associate**: [Verify on Microsoft Learn](https://learn.microsoft.com/en-us/users/enochayivor-0815/credentials/f46a46b56d4133fb)
- **OpenSRE Core Contributor**: [13 Merged PRs](https://github.com/Tracer-Cloud/opensre/pulls?q=is%3Apr+is%3Amerged+author%3Acloudenochcsis)
- **In Progress**: Certified Kubernetes Administrator (CKA) &middot; HashiCorp Certified: Terraform Infrastructure Engineer Professional (002)
- **Technical Writing**: [cloudenoch.hashnode.dev](https://cloudenoch.hashnode.dev/)
