
# PRD.md
# Product Requirements Document

**Product:** Muhammad Naufal Mufid Personal Portfolio  
**Version:** 1.0  
**Status:** Approved Baseline  
**Primary Language:** English

---

## 1. Product Overview

The product is a personal portfolio website for Muhammad Naufal Mufid.

The website presents the owner as a Frontend Developer and Web Developer through personal information, selected projects, technical skills, certificates, and professional contact information.

The website must provide an elegant, creative, approachable, and interactive experience.

The portfolio will use local data and static assets. No backend or database is required for the initial version.

---

## 2. Product Goals

1. Establish a professional online presence.
2. Showcase selected web development projects.
3. Present technical skills clearly.
4. Display certificates and achievements.
5. Allow visitors to download the owner's CV.
6. Provide clear contact options.
7. Make content updates simple through local files.
8. Avoid unnecessary backend infrastructure.

---

## 3. Target Audience

- Recruiters and HR teams.
- Potential employers.
- Internship coordinators.
- Developers and designers.
- Potential collaborators.
- Visitors interested in the owner's work.

---

## 4. Scope

### Included in Version 1

- Responsive homepage.
- Floating navigation.
- Hero section.
- About section.
- Selected Works section.
- Skills & Expertise section.
- Certificates & Achievements section.
- Contact section.
- Footer.
- Light/Dark mode toggle.
- Project detail pages.
- Certificate lightbox.
- Download CV.
- Local JavaScript content data.
- Local image assets.

### Not Included in Version 1

- User authentication.
- Admin dashboard.
- CMS.
- Database.
- Backend API.
- User-generated content.
- Comment system.
- Online project submission.
- Complex analytics dashboard.

All content updates will be performed manually through VS Code.

---

## 5. Information Architecture

### Homepage

The homepage must contain sections in this order:

1. Hero
2. About
3. Selected Works
4. Skills & Expertise
5. Certificates & Achievements
6. Contact
7. Footer

### Additional Pages

Project detail route:

`/projects/:slug`

Each project must have its own detail page generated from local data.

---

## 6. Functional Requirements

### FR-01: Homepage

The website must display all approved homepage sections.

The content must use English as its primary language.

### FR-02: Navigation

The website must provide floating navigation.

Navigation links:

- About
- Work
- Skills
- Certificates
- Contact

Navigation must work on desktop and mobile.

### FR-03: Theme Toggle

The website must support Light Mode and Dark Mode.

Requirements:

- Light Mode is the default for first-time visitors.
- Visitors can manually switch themes.
- Save the selected theme in localStorage.
- Restore the saved theme on subsequent visits.
- Apply the theme consistently across all pages and overlays.

### FR-04: Local Project Data

Project information must be stored locally.

Recommended file:

`src/data/projects.js`

Each project object may contain:

- id
- slug
- title
- category
- description
- overview
- problem
- solution
- role
- year
- techStack
- image
- gallery
- features
- github
- demo
- featured

Optional fields may be omitted when information is unavailable.

### FR-05: Project Listing

The Selected Works section must render projects from the local project data.

Adding a new valid project object and its image must automatically add the project to the website.

The project section component should not require modification for ordinary content additions.

### FR-06: Project Detail Pages

Each project must have a dedicated route.

Suggested route:

`/projects/:slug`

The detail page must use a reusable component that reads project data based on the slug.

If optional data is unavailable, the corresponding section must not be displayed.

### FR-07: Local Certificate Data

Certificate information must be stored locally.

Recommended file:

`src/data/certificates.js`

Each certificate may contain:

- id
- title
- issuer
- year
- category
- image
- credentialUrl

### FR-08: Certificate Gallery

The Certificates section must render certificate cards from local data.

Adding a certificate object and its image must automatically add it to the gallery.

### FR-09: Certificate Lightbox

Clicking a certificate image must open a lightbox.

Requirements:

- Display a larger image.
- Provide a close button.
- Support Escape key.
- Work on mobile.
- Support both themes.

### FR-10: Skills Data

Skills must be stored in a local data file.

Suggested file:

`src/data/skills.js`

Skills must be grouped by category.

Do not display arbitrary proficiency percentages.

### FR-11: Contact

The website must display verified contact information.

Possible items:

- Email
- GitHub
- LinkedIn
- Other professional links

Unavailable information must not be displayed as a broken link.

### FR-12: Download CV

The website must provide a Download CV feature.

Placement:

- Hero section.
- Contact section.

CV file location:

`public/files/muhammad-naufal-mufid-cv.pdf`

Requirements:

- Download the PDF when clicked.
- Use a descriptive filename.
- No database or backend is required.
- Replacing the PDF file should not require changing the button component.
- Do not display a broken download link when the file is unavailable.

### FR-13: Responsive Design

The website must support mobile, tablet, and desktop.

There must be no horizontal overflow.

### FR-14: Motion Preferences

Animations must be subtle and must respect the user's reduced-motion preference.

---

## 7. Content Management

The website does not use a CMS.

The codebase is the source of content.

### Adding a Project

1. Add project image to `public/images/projects/`.
2. Open `src/data/projects.js`.
3. Add a new project object.
4. Provide a unique ID and slug.
5. Add verified description and technology stack.
6. Add optional gallery and links if available.
7. Save and verify the website.

### Adding a Certificate

1. Add certificate image to `public/images/certificates/`.
2. Open `src/data/certificates.js`.
3. Add a new certificate object.
4. Enter verified title, issuer, and year.
5. Save and verify the gallery and lightbox.

### Updating CV

1. Open `public/files/`.
2. Replace `muhammad-naufal-mufid-cv.pdf`.
3. Keep the same filename.
4. Verify the Download CV button.

No component changes should be necessary for these routine content updates.

---

## 8. Technical Stack

Recommended technologies:

- React.js
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router
- localStorage

No database or backend is required.

---

## 9. Non-Functional Requirements

### Performance

- Optimize images.
- Lazy-load images when appropriate.
- Avoid unnecessary dependencies.
- Keep animations lightweight.
- Maintain responsive loading behavior.

### Maintainability

- Separate data from UI components.
- Use reusable components.
- Keep project and certificate data in dedicated files.
- Centralize theme variables.
- Use consistent folder and naming conventions.

### Accessibility

- Semantic HTML.
- Keyboard navigation.
- Visible focus states.
- Accessible lightbox.
- Descriptive image alt text.
- Reduced-motion support.

### Reliability

- No broken images.
- No broken links.
- Missing optional data must not break the layout.
- Project routes must handle unknown slugs gracefully.
- Download CV must point to an existing file.

---

## 10. Acceptance Criteria

Version 1 is complete when:

- All homepage sections are implemented.
- Navigation works on desktop and mobile.
- Light Mode is the default for new visitors.
- Dark Mode works and persists after refresh.
- Projects are rendered from local data.
- Every project opens a dedicated detail page.
- Certificates are rendered from local data.
- Certificate images open in a lightbox.
- CV can be downloaded from Hero and Contact.
- New projects can be added through data files.
- New certificates can be added through data files.
- Updating the CV requires replacing only the PDF file.
- No database or backend is required.
- The website works on mobile, tablet, and desktop.
- Production build completes successfully.

---

## 11. Future Enhancements

These features are not required for Version 1:

- Project category filtering.
- Blog or writing section.
- Advanced page transitions.
- More elaborate interactive visual elements.
- Analytics.
- CMS integration if local content maintenance becomes impractical.
