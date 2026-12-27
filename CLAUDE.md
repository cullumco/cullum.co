# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Scott Cullum's practice website, branded Cullum & Co (cullumandco.com), built with Next.js, TypeScript, React, and Tailwind CSS. Keep Scott visibly central and use his first-person voice for his experience, judgment, services, and work. Cullum & Co. is his independent creative technology practice for agencies: he joins the creative team early and personally builds a working prototype. Keep fractional retainers, rates, open-ended maintenance and availability promises out of the pitch. Ignition Zero and Project AIR are credited solely to WWT. Preserve his biography, personal career history, and credited contributions to historical case studies.

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode enabled)
- **Styling**: Tailwind CSS with Inter, Barlow Condensed and DM Mono (via next/font)
- **UI Library**: React 18 with lucide-react for icons
- **Package Manager**: npm (Node.js >= 22.0.0 required)

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on port 3000)
npm run dev

# Type checking (without emitting files)
npm run typecheck

# Lint the codebase
npm run lint

# Build for production
npm run build

# Start production server (runs on port 3000)
npm start
```

## Architecture

### App Structure

The application uses Next.js App Router with a single-page layout pattern:

- **app/layout.tsx**: Root layout with metadata, global styles, and JSON-LD structured data
- **app/page.tsx**: Main page component that composes all sections
- **app/globals.css**: Global styles including Tailwind directives and custom CSS
- **app/components/**: Individual section components
- **app/work/[slug]/page.tsx**: Dynamic routes for individual project case studies
- **app/robots.ts**: Dynamic robots.txt generation
- **app/sitemap.ts**: Dynamic sitemap.xml generation
- **data/content.ts**: Centralized content management (single source of truth)

### Component Architecture

The site follows a section-based component architecture where each major section is an isolated component:

- **Navigation.tsx**: Top navigation bar with mobile menu (client component)
- **Home.tsx**: Hero with the headline and the Baltimore print
- **ScanPrint.tsx**: The scanner interaction over the hero print (client component)
- **HowIHelp.tsx**: "Bring me in early" section
- **Work.tsx**: Two featured AKQA projects and the archive link
- **Footer.tsx**: Marigold contact close, `#contact` on every page
- **CopyEmail.tsx**: Email link with a copy button (client component)
- **PageHero.tsx**, **Folio.tsx**: Inner-page header and the ruled section label

All components are composed together in `app/page.tsx` in a single-page layout. Each component is a named export (not default export).

**Important**: Most components are server components by default. Only Navigation.tsx, ScanPrint.tsx and CopyEmail.tsx use the 'use client' directive.

### Data Management

All site content is centralized in a single file for easy updates:

- **data/content.ts**: Single source of truth containing:
  - `siteMeta`: Site-wide metadata (name, email, social links)
  - `nav`: Navigation links
  - `homePage`: Hero content, "Bring me in early" rows, and curated featured-project slugs and summaries
  - `aboutPage`: Narrative sections about background and approach
  - `servicesPage`: The first engagement and an illustrative brief. Section ids are public deep links
  - `workPage`: Project previews and full case study content; the first section introduces the problem, Scott's contribution, and supported result before the media, with the remaining sections providing detail
  - `footer`: Footer content

This centralized approach allows content updates without touching component code. Components import only what they need from this file.

### Styling Approach

- Uses Tailwind CSS utility classes exclusively
- Type: Inter for copy and headlines, Barlow Condensed Bold for one uppercase phrase per headline (`.strip`), DM Mono for credits and folios (`.credit`)
- Responsive breakpoints: md, lg variants used throughout
- Color palette: `paper`, `ink`, `pine`, `marigold` and `mint` in tailwind.config.js. Ink on marigold, paper on pine. Orange is no longer a UI color
- Smooth scroll behavior enabled globally
- Mobile-first responsive design with hamburger menu on mobile

### Configuration

- **Path alias**: `@/*` maps to project root (configured in tsconfig.json)
- **TypeScript**: Strict mode enabled, targeting ES2017
- **Module resolution**: bundler mode for Next.js compatibility
- **ESLint**: Extends `next/core-web-vitals` configuration

## Port Configuration

Both development and production servers are explicitly configured to run on port 3000 (via `-p 3000` flag in package.json scripts).

## SEO & Metadata

- Structured data (JSON-LD) for the Cullum & Co practice and Scott Cullum as a separate Person in app/layout.tsx
- Open Graph and Twitter Card metadata configured
- Dynamic robots.txt via app/robots.ts
- Dynamic sitemap.xml via app/sitemap.ts
- metadataBase set from siteMeta.url (https://cullumandco.com)
- `data/brand.ts` supplies the same sharing image (`public/images/cullum-and-co-share.jpg`) and the `pageMetadata` helper to every page, including case studies
- Run `node scripts/generate-brand-assets.mjs` after changing brand artwork. It preserves the supplied originals in `public/images/brand`, fits the badge into `public/images/cullum-and-co-badge-share.png` (also retained at `/og.png`), and creates curled-C browser/Apple icons recolored to ink on marigold plus a multi-size favicon. Header/footer wordmark styling remains separate.

## Routing Structure

- **/** - Main single-page scroll experience (Home → About → Services → Work → Contact)
- **/work/[slug]** - Individual project case study pages:
  - `/work/ignition-zero-project-air`
  - `/work/wwf-together`
  - `/work/verizon-express-store`
  - `/work/audiusa`

Navigation uses anchor links (`#home`, `#about`, etc.) for smooth scrolling on the main page.

## Content Updates

To update site content, edit `data/content.ts`. No component changes needed for:
- Changing copy/messaging
- Adding/removing services
- Adding/removing projects
- Updating contact information

## Environment Variables

See `.env.local.example` for template. Environment variables should be stored in `.env.local` (gitignored).
