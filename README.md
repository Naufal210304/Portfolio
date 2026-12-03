
# Muhammad Naufal Mufid — Personal Portfolio

A personal portfolio website for Muhammad Naufal Mufid, showcasing selected projects, technical skills, certificates, and professional information.

The website presents the owner as a Frontend Developer and AI-Assisted Developer.

---

## Creative Direction

**Concept:** The Digital Atelier

A combination of:

- Elegant Editorial
- Modern Minimalism
- Experimental Interaction

The portfolio uses a warm ivory visual identity, expressive serif typography, subtle motion, and interactive elements.

### Main Visual Identity

- Background: Warm Ivory
- Primary Typography: Charcoal
- Accent: Soft Blue
- Decorative Accent: Muted Gold
- Display Font: DM Serif Display
- Body Font: Manrope

### Themes

The website supports:

- Light Mode
- Dark Mode

Light Mode is the default for first-time visitors.

The selected theme is saved using localStorage.

---

## Features

- Responsive homepage.
- Floating experimental navigation.
- Typography-driven hero section.
- About section.
- Selected Works section.
- Skills & Expertise section.
- Certificates & Achievements gallery.
- Certificate lightbox.
- Dedicated project detail pages.
- Light/Dark mode toggle.
- First-visit resource-readiness splash screen, once per browser session.
- Fine-pointer desktop cursor with native-cursor and reduced-motion fallbacks.
- Validated contact form that opens a prefilled WhatsApp message for review.
- Download CV.
- Local JavaScript content management.
- Subtle scroll and hover animations.

---

## Technology Stack

Implemented technologies:

- React 19 and Vite 7
- JavaScript (JSX)
- Tailwind CSS 4
- Framer Motion
- Lucide React
- React Router DOM 7
- localStorage for the theme preference

No database, backend, or external form service is required.

---

## Documentation

The project includes these documentation files:

| File | Description |
|---|---|
| DESIGN.md | Visual identity and design system |
| PRD.md | Product requirements |
| TASKS.md | Development checklist |
| CONTENT.md | Content inventory |
| README.md | Project documentation |

Read these files before implementing major changes.

---

## Getting Started

Install the project dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Open the local URL provided by Vite.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

Use the actual scripts in package.json as the source of truth.

---

## Project Structure

```text
public/
├── files/
│   └── muhammad-naufal-mufid-cv.pdf
└── images/
    ├── projects/       # Add verified project screenshots here
    └── certificates/   # Optimized certificate images

src/
├── assets/
├── components/
│   ├── layout/
│   └── ui/            # Includes splash screen, custom cursor, and lightbox
├── data/
│   ├── profile.js
│   ├── projects.js
│   ├── skills.js
│   └── certificates.js
├── hooks/
├── pages/
├── sections/
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx

DESIGN.md
PRD.md
TASKS.md
CONTENT.md
README.md
```

Legacy source images that are not used by the new site are retained under
`src/assets/archive/`. Project cover images are not fabricated; until verified
screenshots are supplied, the project cards show a clearly marked preview
placeholder.

---

## Local Content Management

The website uses local JavaScript files as its content source.

There is no admin dashboard or database.

### Add a New Project

1. Add the project image to `public/images/projects/`.
2. Open `src/data/projects.js`.
3. Add a new project object.
4. Provide a unique ID and slug.
5. Add the project title, category, description, and verified technologies.
6. Add optional gallery images and links if available.
7. Save and verify the project listing and detail page.

Example:

```js
{
  id: "sample-project",
  slug: "sample-project",
  title: "Sample Project",
  category: "Web Application",
  description: "A concise project description.",
  techStack: ["React.js", "Tailwind CSS"],
  image: "/images/projects/sample-project.webp",
  overview: "A verified project overview.",
  demo: "https://example.com"
}
```

Only add technologies and project details that have been verified. Optional
fields such as `image`, `techStack`, and `demo` can be omitted until available.

### Add a New Certificate

1. Add the certificate image to `public/images/certificates/`.
2. Open `src/data/certificates.js`.
3. Add a new certificate object.
4. Enter the verified title, issuer, year, and category.
5. Save and verify the certificate gallery and lightbox.

Example:

```js
{
  id: "certificate-id",
  title: "Certificate Title",
  issuer: "Issuing Organization",
  year: "2025",
  image: "/images/certificates/certificate-title.webp"
}
```

The existing verified certificate files are shown with their actual titles.
The `CONTENT.md` entries for Dicoding Data Analyst and Dicoding Python Basics
do not currently have matching certificate images. Their cards show a clear
image placeholder and are not linked to another certificate's image.

### Update Skills

Open `src/data/skills.js` and update the relevant skill category.

### Update Profile Information

Open `src/data/profile.js` and update the relevant information.

The UI components should read from these data files instead of duplicating content in multiple components.

### Configure the WhatsApp Contact Form

Set `contact.whatsapp` in `src/data/profile.js` to the verified international
phone number using digits only (country code included, with no `+`, spaces, or
punctuation). The form validates its required fields and opens a URL-encoded
message in WhatsApp. Visitors review and manually send the message; opening
WhatsApp does not mean the message was delivered.

---

## Download CV

The CV is stored locally.

File location:

`public/files/muhammad-naufal-mufid-cv.pdf`

The Download CV button is available in:

- Hero section.
- Contact section.

To update the CV:

1. Open `public/files/`.
2. Replace the existing PDF.
3. Keep the same filename.
4. Test the download button.

No component changes are required when the PDF is replaced with the same filename.

---

## Theme Behavior

- First-time visitors see Light Mode.
- Visitors can switch between Light and Dark Mode.
- The selected theme is saved in localStorage.
- The preference uses the `portfolio-theme` key.
- The saved theme is restored on subsequent visits.
- Both themes must work on every page and overlay.

---

## Splash Screen and Custom Cursor

The splash screen tracks document, initial resource, font, and application
render readiness. It is shown once per browser session using the
`portfolio-splash-shown` sessionStorage key; it does not use a fixed progress
timer. Resource timeouts allow the site to continue if optional resources fail.

The custom cursor is limited to fine-pointer devices with hover support and is
disabled when reduced motion is requested. Text inputs restore the native
cursor.

---

## Project Detail Pages

Each project has its own route:

`/projects/:slug`

The project detail page uses a reusable component that reads the relevant project data.

Optional sections are hidden when data is unavailable.

The hosting platform must support SPA route fallback so direct visits to project detail URLs work after refresh.

---

## Image Guidelines

- Use descriptive filenames.
- Prefer optimized WebP images.
- Keep certificate images readable.
- Optimize project screenshots.
- Use appropriate aspect ratios.
- Add meaningful alt text.
- Avoid unnecessarily large image files.

---

## Quality Checklist

Before deployment:

- Verify all project information.
- Verify all certificate information.
- Verify CV PDF.
- Test Light Mode and Dark Mode.
- Test theme persistence.
- Test first-visit splash and session persistence.
- Test custom cursor and reduced-motion behavior.
- Test contact validation, WhatsApp handoff, and popup-block fallback.
- Test project detail routes.
- Test certificate lightbox.
- Test Download CV.
- Test mobile, tablet, and desktop.
- Check keyboard accessibility.
- Check reduced-motion behavior.
- Check broken images and links.
- Check browser console.
- Run production build.

---

## Deployment

The website can be deployed to a static hosting provider such as Vercel.

Typical Vite configuration:

- Build command: `npm run build`
- Output directory: `dist`

Ensure the hosting provider supports SPA route fallback for project detail routes.

After deployment, verify:

- Homepage.
- Project detail URLs.
- Theme toggle.
- Certificate lightbox.
- CV download.
- Responsive layouts.

---

## Content Accuracy

Do not publish:

- Unverified project technologies.
- Fabricated achievements.
- Invented experience years.
- Fake certificate information.
- Broken external links.
- Placeholder text.

Use CONTENT.md to track information that still needs confirmation.
