
# TASKS.md
# Portfolio Development Checklist

**Project:** Muhammad Naufal Mufid Portfolio  
**Reference:** DESIGN.md, PRD.md, CONTENT.md

Check each task after implementation and testing.

---

## Phase 1 — Project Setup

- [ ] Create React + Vite project.
- [ ] Configure Tailwind CSS.
- [ ] Install Framer Motion.
- [ ] Install Lucide React.
- [ ] Install React Router.
- [ ] Create initial folder structure.
- [ ] Configure DM Serif Display font.
- [ ] Configure Manrope font.
- [ ] Create global CSS.
- [ ] Create light and dark theme variables.
- [ ] Verify development server.
- [ ] Initialize Git repository.

## Phase 2 — Design Foundation

- [ ] Implement light theme palette.
- [ ] Implement dark theme palette.
- [ ] Implement typography scale.
- [ ] Create responsive container.
- [ ] Create reusable Button component.
- [ ] Create reusable SectionHeading component.
- [ ] Create reusable layout components.
- [ ] Create consistent hover states.
- [ ] Create visible focus states.
- [ ] Verify color contrast.

## Phase 3 — Navigation and Theme

- [ ] Build floating desktop navigation.
- [ ] Build mobile navigation.
- [ ] Add About navigation link.
- [ ] Add Work navigation link.
- [ ] Add Skills navigation link.
- [ ] Add Certificates navigation link.
- [ ] Add Contact navigation link.
- [ ] Implement theme toggle.
- [ ] Set Light Mode as first-visit default.
- [ ] Save theme preference in localStorage.
- [ ] Restore saved theme after refresh.
- [ ] Verify theme across all routes.

## Phase 4 — Homepage Sections

- [ ] Build Hero section.
- [ ] Implement typography-driven hero.
- [ ] Add Explore My Work CTA.
- [ ] Add Download CV CTA.
- [ ] Build About section.
- [ ] Build Selected Works section.
- [ ] Build Skills & Expertise section.
- [ ] Build Certificates & Achievements section.
- [ ] Build Contact section.
- [ ] Add Download CV to Contact.
- [ ] Build Footer.
- [ ] Verify section order.

## Phase 5 — Local Data Architecture

- [ ] Create src/data/profile.js.
- [ ] Create src/data/projects.js.
- [ ] Create src/data/skills.js.
- [ ] Create src/data/certificates.js.
- [ ] Define project data structure.
- [ ] Define certificate data structure.
- [ ] Define skills data structure.
- [ ] Create public/images/projects/.
- [ ] Create public/images/certificates/.
- [ ] Create public/files/.
- [ ] Implement missing-image fallback.
- [ ] Verify data-driven rendering.

## Phase 6 — Project Listing and Detail Pages

- [ ] Build reusable ProjectCard component.
- [ ] Render projects from projects.js.
- [ ] Configure React Router.
- [ ] Create project detail route.
- [ ] Build reusable ProjectDetail component.
- [ ] Render project information using slug.
- [ ] Add project cover image.
- [ ] Add technology stack.
- [ ] Add optional gallery.
- [ ] Add optional GitHub link.
- [ ] Add optional demo link.
- [ ] Hide unavailable optional sections.
- [ ] Handle unknown project slugs.
- [ ] Test direct access to project detail URLs.

## Phase 7 — Certificate Gallery and Lightbox

- [ ] Build CertificateCard component.
- [ ] Render certificates from certificates.js.
- [ ] Build responsive certificate gallery.
- [ ] Implement lightbox.
- [ ] Add close button.
- [ ] Add Escape key behavior.
- [ ] Prevent background scrolling while open.
- [ ] Add lightbox transition.
- [ ] Test lightbox on mobile.
- [ ] Test lightbox in both themes.

## Phase 8 — Download CV

- [ ] Add CV PDF to public/files/.
- [ ] Use filename muhammad-naufal-mufid-cv.pdf.
- [ ] Implement reusable DownloadCV button or link.
- [ ] Add Download CV to Hero.
- [ ] Add Download CV to Contact.
- [ ] Set descriptive download filename.
- [ ] Verify PDF download.
- [ ] Verify replacement of CV works without component changes.
- [ ] Ensure no broken link when CV is unavailable.

## Phase 9 — Motion and Interaction

- [ ] Add hero text reveal.
- [ ] Add section reveal animations.
- [ ] Add project hover effects.
- [ ] Add navigation interactions.
- [ ] Add button interactions.
- [ ] Add lightbox transition.
- [ ] Add theme transition.
- [ ] Respect prefers-reduced-motion.
- [ ] Verify mobile interaction.
- [ ] Check animation performance.

## Phase 10 — Content and Assets

- [ ] Confirm profile information.
- [ ] Finalize Hero copy.
- [ ] Finalize About copy.
- [ ] Confirm project descriptions.
- [ ] Confirm actual project technology stacks.
- [ ] Collect project screenshots.
- [ ] Collect certificate images.
- [ ] Verify certificate names.
- [ ] Verify certificate issuers.
- [ ] Verify certificate years.
- [ ] Add CV PDF.
- [ ] Confirm email address.
- [ ] Confirm GitHub URL.
- [ ] Confirm LinkedIn URL.
- [ ] Optimize images.
- [ ] Remove placeholder content.

## Phase 11 — Testing and Quality Assurance

- [ ] Test small mobile layout.
- [ ] Test large mobile layout.
- [ ] Test tablet layout.
- [ ] Test desktop layout.
- [ ] Test navigation.
- [ ] Test theme toggle.
- [ ] Test theme persistence.
- [ ] Test all project cards.
- [ ] Test all project detail routes.
- [ ] Test unknown project route.
- [ ] Test certificate lightbox.
- [ ] Test Escape key.
- [ ] Test Download CV.
- [ ] Test keyboard navigation.
- [ ] Test reduced-motion behavior.
- [ ] Check broken images.
- [ ] Check broken links.
- [ ] Check horizontal overflow.
- [ ] Check browser console.
- [ ] Run production build.

## Phase 12 — Deployment

- [ ] Choose deployment platform.
- [ ] Connect Git repository.
- [ ] Configure build command.
- [ ] Configure output directory.
- [ ] Deploy website.
- [ ] Verify homepage production URL.
- [ ] Verify project detail URLs after refresh.
- [ ] Verify CV download on production.
- [ ] Verify mobile layout on production.
- [ ] Verify both themes on production.
- [ ] Configure custom domain if available.
- [ ] Update README with deployment URL.

---

## Definition of Done

A task is complete only when:

1. It follows DESIGN.md.
2. It satisfies the relevant PRD.md requirement.
3. It works on relevant screen sizes.
4. It has no obvious console errors.
5. It is accessible where applicable.
6. It does not introduce fabricated information.
7. It has been tested before being marked complete.
