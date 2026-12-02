# ApexBuild Construction

A premium construction and architecture studio website concept.

**Tagline:** Built with Purpose. Made to Last.

This is a fictional portfolio-training project. Concept projects and sample copy must not be presented as genuine completed client work, verified company credentials, customer reviews, licences, awards, or business performance results.

## Project status

The current foundation includes the shared marketing shell, responsive navigation, footer, theme tokens, and an initial public homepage. Additional pages, project-detail storytelling, the consultation form, and the remaining interactions are planned for later milestones.

The consultation form is not connected to a live submission service. Do not represent demo-mode submissions as enquiries received by a real business.

## Technology

- React
- Vite
- React Router
- Tailwind CSS
- Apper's runtime SDK and project adapter
- CSS-based responsive design and motion

## Local development

1. Install Node.js and npm.
2. Clone this repository.
3. Install packages with `npm install`.
4. Copy `.env.example` to `.env`.
5. Obtain the correct Apper runtime values from the Apper project settings and place them in your local `.env`.
6. Start the development server with `npm run dev`.
7. Build with `npm run build`.
8. Preview with `npm run preview`.

### Apper runtime dependency

This source references the Apper SDK CDN and Apper's runtime adapter. A standalone copy may require an accessible SDK runtime and valid project configuration. The values in `.env.example` are placeholders, not working credentials.

Before deploying outside Apper, verify the SDK loading and adapter requirements and replace platform-dependent services where necessary. Do not assume an Apper-hosted project can be deployed independently without this work.

## Environment variables

The local `.env` file is ignored by Git. Only the placeholder `.env.example` belongs in source control.

Never commit real credentials, private keys, tokens, or production environment files.

## Project structure

- `src/pages/` — route-level pages
- `src/components/marketing/` — public website shell and shared marketing components
- `src/assets/` — local visual assets
- `src/theme.css` — brand and theme design tokens
- `src/config/` — application identity configuration
- `src/services/` — Apper adapter and project services
- `src/layouts/` — platform route layouts

## Images and fonts

The initial hero artwork is an original SVG placeholder. Replace it with properly licensed architectural photography before presenting the site as a finished portfolio. Fonts are currently requested from Google Fonts with system fallbacks.

## GitHub workflow

Repository: https://github.com/ashutosh785069lophhills/apexbuild-construction

This repository contains a source snapshot exported from the Apper project. This workflow does not configure automatic two-way synchronization. Changes made in Apper must be committed to GitHub as a separate handoff step unless a native repository connection is configured in the Apper dashboard.

## Known limitations

- Business contact details and service areas are placeholders.
- No database is connected.
- No live enquiry endpoint or email notification service is configured.
- Sample portfolio items will be demonstration concepts.
- Apper runtime services may need adaptation for independent hosting.
- Browser compatibility, accessibility, and performance testing remain to be completed.

## Source snapshot note

The platform's starter mock-user file is intentionally excluded from this public repository because it contains password-like demo authentication fields. The public marketing site does not require demo login credentials.
