# Omkar Patil — Portfolio

A premium, production-ready portfolio built for a Full Stack Developer & AI Engineer. Designed with a focus on refined aesthetics, system architecture, and accessibility, moving away from standard portfolio templates toward a product-landing-page feel.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: React Icons (Fi)
- **Build Tool**: Turbopack

## Folder Structure

```
src/
├── app/                  # Next.js App Router layout, page, and SEO metadata
├── components/           # UI Components
│   ├── about/            # Concise introduction section
│   ├── common/           # Reusable layout architecture (Section, Headers)
│   ├── contact/          # Minimalist contact links
│   ├── hero/             # Above-the-fold introductory showcase
│   ├── interviewiq/      # Flagship product deep-dive
│   ├── navigation/       # Sticky application shell
│   ├── projects/         # Additional project cards
│   └── tech/             # Categorized tech stack badges
└── lib/                  # Shared utilities
    ├── layout/           # Standardized spacing and container tokens
    └── motion/           # Centralized Framer Motion variants
```

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:3000` to view the application.

## Build Instructions

To generate an optimized static production build:

```bash
npm run build
```

This will run the Turbopack compiler, type-check with TypeScript, and output the optimized files to the `.next` directory.

## Deployment Instructions

This portfolio is optimized for deployment on Vercel.

1. Push your code to a GitHub repository.
2. Import the project in your Vercel Dashboard.
3. The build settings will automatically configure for Next.js.
4. Click **Deploy**.

## Performance & SEO Highlights

- **Dynamic OG Images**: Utilizes `next/og` for dynamic social preview generation.
- **Centralized Motion**: Prevents memory duplication by passing shared JS object references for all scroll-triggered animations.
- **Semantic HTML**: Fully accessible `<section>`, `<nav>`, and heading structures with explicit `aria-label` tags for screen readers.
- **Zero Heavy Assets**: Complex layouts (like the abstract dashboard) are rendered via pure CSS rather than network-heavy images.
