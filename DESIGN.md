# DESIGN.md
# Muhammad Naufal Mufid — Portfolio Design System

**Version:** 2.0  
**Status:** Final Design Specification  
**Concept:** The Digital Atelier  
**Primary Language:** English

---

# 1. Creative Direction

## 1.1 Concept: The Digital Atelier

The portfolio is designed as a personal digital space that represents a developer with a strong interest in design, creativity, and meaningful digital experiences.

The visual identity combines:

- **Elegant Editorial:** Expressive serif typography, intentional whitespace, and editorial composition.
- **Modern Minimalism:** Clean layouts, clear hierarchy, and restrained UI elements.
- **Experimental Interaction:** Distinctive floating navigation, custom cursor, scroll-based animations, and interactive details.
- **Immersive Experience:** A carefully designed first-visit splash screen and meaningful transitions throughout the website.

## 1.2 Brand Personality

- Elegant
- Mature
- Creative
- Friendly
- Approachable
- Detail-oriented
- Experimental

## 1.3 Desired First Impression

A frontend developer with good design taste who builds thoughtful digital experiences through creativity, technical fundamentals, and AI-assisted workflows.

## 1.4 Design Principles

1. Typography is the primary visual element.
2. Project content must remain the main focus.
3. Interactions should encourage exploration without distracting visitors.
4. Layouts can be asymmetrical but must remain intuitive.
5. The website must work properly on mobile devices.
6. Light and dark themes must both have a consistent visual identity.
7. Animations should feel intentional and connected to the visual concept.
8. Loading experiences should communicate real website readiness.
9. Interactive elements must remain accessible.
10. Avoid unnecessary visual decoration and excessive animation.

---

# 2. Visual Identity

## 2.1 Light Theme Palette

| Token | Hex | Usage |
|---|---|---|
| Background | #F5F2EC | Main background |
| Surface | #FFFFFF | Cards and panels |
| Primary Text | #222222 | Main typography |
| Secondary Text | #77736D | Supporting text |
| Accent | #7889B8 | Primary accent |
| Accent Soft | #E7EAF2 | Accent background |
| Muted Gold | #C5A77B | Decorative details |
| Stone | #A8A39A | Subtle labels |
| Border | #DED9D0 | Borders and dividers |

## 2.2 Dark Theme Palette

| Token | Hex | Usage |
|---|---|---|
| Background | #191A1E | Main background |
| Surface | #24252B | Cards and panels |
| Primary Text | #F3F0EA | Main typography |
| Secondary Text | #AAA9AE | Supporting text |
| Accent | #9AA9D1 | Primary accent |
| Accent Soft | #303544 | Accent background |
| Muted Gold | #C5A77B | Decorative details |
| Stone | #8D8C91 | Subtle labels |
| Border | #383941 | Borders and dividers |

Use CSS variables for theme colors. Avoid hardcoding colors throughout individual components.

## 2.3 Typography

| Role | Font | Usage |
|---|---|---|
| Display / Heading | DM Serif Display | Large headlines and editorial titles |
| Body / Interface | Manrope | Paragraphs, navigation, buttons, labels |

Typography should feel elegant but remain readable.

Use large serif typography for important headlines and modern sans-serif typography for interface elements.

## 2.4 Visual Language

- Warm ivory background.
- Charcoal typography.
- Soft blue as the primary accent.
- Muted gold for limited decorative details.
- Fine borders and subtle separators.
- Generous whitespace.
- Editorial asymmetrical compositions.
- Abstract geometric decorations used sparingly.
- Subtle grain or texture where appropriate.
- No personal portrait is required.

---

# 3. First Visit Splash Screen

## 3.1 Purpose

Create a distinctive first impression before visitors enter the homepage.

The splash screen should feel like an elegant digital atelier opening its doors, rather than a conventional website loading spinner.

## 3.2 Visual Concept

Use a minimal editorial loading composition.

Elements:

- Monogram: NM.
- Name: Muhammad Naufal Mufid.
- Small uppercase label: DIGITAL PORTFOLIO.
- Animated loading percentage from 0% to 100%.
- Thin horizontal progress line.
- Optional subtle decorative typography.
- Warm ivory background in Light Mode.
- Corresponding dark background in Dark Mode.

The composition should be centered and visually balanced.

## 3.3 Loading Animation

Use a numerical percentage combined with an animated horizontal progress indicator.

Example:

```text
NM

MUHAMMAD NAUFAL MUFID
DIGITAL PORTFOLIO

Preparing the experience...

                  68%

━━━━━━━━━━━━━━━━━━━━
```

The loading percentage must reflect actual website readiness as closely as possible.

Requirements:

1. Begin at 0%.
2. Track the loading of critical website resources.
3. Consider document readiness, stylesheets, JavaScript execution, fonts, and important images.
4. Preload or prioritize essential assets when appropriate.
5. Update the progress indicator as resources become ready.
6. Reach 100% only when the required initial resources and application rendering are ready.
7. Transition smoothly into the homepage.
8. Avoid an artificial fixed-duration loading timer.

Do not simply animate from 0% to 100% independently of the actual loading process.

The implementation may use browser resource-loading events, document readiness, font readiness, and image loading states to estimate initial readiness.

Important technical consideration:

A static website cannot reliably measure the visitor's entire internet connection speed or guarantee that every future resource has downloaded. Therefore, the percentage should represent the readiness of the initial critical website resources, not pretend to be an exact measurement of network bandwidth.

If a resource fails to load:
- Do not allow the splash screen to remain stuck indefinitely.
- Handle failed or optional resources gracefully.
- Allow the website to become accessible.
- Display fallback content where necessary.

## 3.4 First-Visit Behavior

The splash screen must appear only once per browser session.

Requirements:

- Display on the first website visit in a browser session.
- Do not display again when the visitor refreshes the page.
- Do not display again when navigating between homepage and project detail pages.
- Do not replay when returning to the homepage during the same session.
- Display again when a new browser session begins.

Use `sessionStorage` to track whether the splash screen has already been displayed.

Suggested key:

`portfolio-splash-shown`

Do not use localStorage for this behavior because the splash screen should be eligible to appear again in a new browser session.

## 3.5 Transition to Homepage

When loading reaches 100%:

- Complete the progress line animation.
- Fade out the splash composition.
- Reveal the homepage with a subtle transition.
- Avoid a sudden white flash or layout jump.
- Keep the transition elegant and relatively short.

## 3.6 Accessibility and Performance

- Respect `prefers-reduced-motion`.
- Avoid blocking website content indefinitely.
- Do not preload every image on the website.
- Prioritize only critical initial resources.
- Keep the splash screen lightweight.
- Ensure the homepage remains usable if the splash logic encounters an error.

---

# 4. Custom Cursor

## 4.1 Purpose

Create a distinctive desktop interaction that reinforces the experimental and creative identity of The Digital Atelier.

## 4.2 Visual Concept

Use a two-part custom cursor:

1. A small central dot that follows the pointer directly.
2. A larger circular outline that follows with a slight delay.

Visual direction:

- Minimal circular shapes.
- Soft blue or muted gold accent.
- Smooth movement.
- Subtle trailing effect.
- Elegant scaling interactions.

The cursor should remain visually restrained and must not distract from content.

## 4.3 Interactive States

Implement different cursor states:

| Target | Cursor Behavior |
|---|---|
| Normal content | Small dot and trailing outline |
| Links | Slightly enlarge |
| Buttons | Expand with subtle accent |
| Project cards | Expand and optionally display VIEW |
| Certificate images | Expand and indicate VIEW |
| Text inputs | Return to an unobtrusive pointer or text cursor |
| Disabled elements | Do not imply interaction |

Optional labels such as VIEW should only appear when they improve the interaction.

## 4.4 Desktop-Only Behavior

Requirements:

- Enable only on devices with a fine pointer.
- Disable on touch devices.
- Disable when `prefers-reduced-motion` requires reduced interaction.
- Hide the native cursor only when the custom cursor is active and functioning.
- Restore the native cursor if the custom cursor fails.
- Keep all interactive elements usable without the custom cursor.
- Never allow the cursor to block clicks or pointer events.

Use appropriate pointer capability detection, such as `pointer: fine` and `hover: hover`.

## 4.5 Performance

- Use optimized pointer movement handling.
- Avoid unnecessary React state updates on every pointer movement.
- Use performant transforms.
- Avoid expensive blur and shadow effects.
- Clean up event listeners correctly.

The custom cursor must not negatively affect scrolling, clicking, or general website performance.

---

# 5. Navigation Design

## 5.1 Floating Experimental Navigation

The navigation uses a floating pill-shaped design with a subtle glassmorphism effect.

Desktop navigation:

- Monogram: NM.
- About
- Work
- Skills
- Certificates
- Contact
- Light/Dark theme toggle

Requirements:

- Floating near the top of the viewport.
- Translucent surface with sufficient text contrast.
- Subtle blur and border.
- Compact behavior while scrolling if appropriate.
- Smooth anchor navigation.
- Clear active and hover states.
- Subtle entrance animation.

## 5.2 Mobile Navigation

On mobile:

- Use a compact floating navigation.
- Display a clear menu button.
- Show navigation links in an accessible menu.
- Keep the theme toggle accessible.
- Avoid hover-dependent interactions.
- Use comfortable touch targets.

---

# 6. Homepage Structure

The homepage must contain these sections in the following order:

1. Hero
2. About
3. Selected Works
4. Skills & Expertise
5. Certificates & Achievements
6. Contact
7. Footer

Each section should have its own visual rhythm and animation behavior while maintaining a consistent overall design language.

## 6.1 Hero Section

### Purpose

Introduce the developer and establish the portfolio identity.

### Content

- Name: Muhammad Naufal Mufid.
- Role: Frontend Developer.
- Supporting introduction in English.
- Primary CTA: Explore My Work.
- Secondary CTA: Download CV.
- Additional CTA: Let's Connect.

### Visual Direction

- Typography-driven layout.
- Large serif name.
- Small uppercase editorial labels.
- Abstract decorative elements.
- Subtle motion.
- Scroll indicator.
- No human portrait.

### Animation

- Main heading: staggered word or line reveal.
- Supporting text: fade and slide upward.
- CTA buttons: sequential reveal.
- Decorative elements: subtle floating or rotation.
- Scroll indicator: gentle repeating movement.

The Hero animation should begin after the splash screen has completed.

The content must remain readable and accessible if animations are disabled.

The Download CV button must link to:

`/files/muhammad-naufal-mufid-cv.pdf`

The file should be placed inside `public/files/`.

## 6.2 About Section

### Purpose

Introduce the developer's background, interests, and approach to development.

### Visual Direction

- Editorial typography.
- Asymmetrical composition.
- Abstract decorative elements.
- No personal portrait required.
- Clear distinction between heading and supporting content.

### Animation

- Section heading reveals when entering the viewport.
- Paragraphs appear progressively with subtle stagger.
- Decorative elements use gentle movement.
- Supporting labels may fade in separately.

Avoid animating every individual word if it negatively affects readability.

The content must be factual. Do not invent employment history, years of experience, or professional achievements.

## 6.3 Selected Works Section

### Purpose

Showcase selected projects.

### Requirements

- Use visually interesting project compositions.
- Avoid identical generic cards.
- Display project image, title, category, and short description.
- Display relevant technology labels.
- Each project must link to its own dedicated detail page.
- Project content must be generated from local JavaScript data.

### Animation

- Section title: editorial reveal.
- Project cards: staggered scroll reveal.
- Images: subtle scale or clip-path reveal.
- Hover: image scale and subtle content movement.
- CTA or project link: smooth interactive feedback.

Project cards may use alternating layouts or different image proportions to create an editorial composition.

Avoid excessive parallax and distracting movement.

## 6.4 Skills & Expertise Section

### Purpose

Present technical capabilities.

### Suggested Categories

- Frontend Development.
- Styling & UI.
- Programming & Backend.
- Database.
- Tools & Platforms.
- AI & Development Workflow.

### Visual Direction

- Typography-based layout.
- Grouped skill labels.
- Editorial grid or list composition.
- Subtle icons where appropriate.
- No arbitrary percentage-based proficiency bars.

### Animation

- Category groups reveal sequentially on scroll.
- Skill labels fade or slide into position.
- Hover interactions may subtly change text or accent color.

Do not use fake progress indicators or imply proficiency levels that have not been established.

## 6.5 Certificates & Achievements Section

### Purpose

Showcase certificates and learning achievements visually.

### Requirements

- Responsive certificate gallery.
- Display certificate images.
- Show title, issuer, and year when available.
- Clicking an image opens a lightbox.
- Lightbox must support close button and Escape key.
- Images must be optimized.
- Certificate information must come from local JavaScript data.

### Animation

- Section heading: fade and slide reveal.
- Certificate cards: staggered entrance.
- Images: subtle scale reveal.
- Hover: restrained image zoom and overlay.
- Lightbox: smooth fade and scale transition.

### Lightbox Behavior

- Display a larger version of the certificate.
- Provide a close button.
- Support Escape key.
- Allow closing by clicking outside the image where appropriate.
- Prevent background scrolling while open.
- Work properly on mobile.
- Support both light and dark themes.

## 6.6 Contact Section

### Purpose

Encourage visitors to start a conversation through a functional contact form.

The Contact section must contain both a contact form and verified alternative contact links.

### Visual Direction

- Strong editorial heading.
- Generous whitespace.
- Clear form layout.
- Elegant input borders.
- Soft accent colors.
- A clear submission button.
- Consistent styling with the overall portfolio.

### Contact Form Fields

The form must contain:

| Field | Type | Required |
|---|---|---|
| Name | Text | Yes |
| Email | Email | Yes |
| Subject | Text | Yes |
| Message | Textarea | Yes |

Optional field:
- Project type or inquiry category.

### Form Interaction

The form must be fully functional, not merely decorative.

Requirements:

1. Validate required fields.
2. Validate email format.
3. Display clear validation messages.
4. Prevent submission when required values are missing.
5. Display a loading or processing state when submitting.
6. Build a formatted message containing all submitted values.
7. Open WhatsApp with the formatted message.
8. Display an understandable fallback if WhatsApp cannot be opened.
9. Do not clear form values before the submission handoff succeeds.
10. Provide clear feedback after the WhatsApp handoff.

### Submission Destination

Use WhatsApp as the primary submission destination.

The WhatsApp URL must be generated using the official `wa.me` format with a prefilled, URL-encoded message.

The destination phone number must be stored in a single configurable location, preferably:

`src/data/profile.js`

Use an international phone number format without spaces, plus signs, or punctuation in the URL.

Do not invent the recipient's phone number.

Use a clearly marked configuration placeholder until the real WhatsApp number is provided.

Example message structure:

```text
Hello, I would like to get in touch.

Name: [Name]
Email: [Email]
Subject: [Subject]

Message:
[Message]
```

When the visitor submits the form:

- Open WhatsApp in a new tab or application.
- Populate the chat with the complete message.
- Let the visitor review and manually send the message.

Important:

The website must not claim that a message has been delivered merely because WhatsApp was opened. The visitor must still press Send in WhatsApp.

This implementation does not require a backend, database, or email service.

### Alternative Contact Links

Display verified contact information where available:

- Email.
- GitHub.
- LinkedIn.
- Other verified professional links.

Only display verified contact information.

### Contact Form Animation

- Heading: subtle reveal.
- Form container: fade and slide upward.
- Input fields: staggered entrance.
- Focus: smooth border and accent transition.
- Submit button: subtle hover and press interaction.
- Validation messages: smooth appearance.
- Submission feedback: clear and restrained transition.

The form must remain usable on mobile and with keyboard navigation.

## 6.7 Footer

Include:

- Name or monogram.
- Copyright year.
- Short closing statement.
- Optional social links.
- Back-to-top interaction.

### Animation

- Subtle fade-in when entering the viewport.
- Back-to-top button has a smooth hover and press interaction.

---

# 7. Project Detail Page

Every project must have its own dedicated detail page.

Suggested route:

`/projects/:slug`

The page should use a reusable ProjectDetail component.

Recommended content:

1. Project title.
2. Category.
3. Cover image.
4. Overview.
5. Problem or purpose.
6. Solution.
7. Key features.
8. Role and contribution.
9. Technology stack.
10. Additional screenshots.
11. GitHub repository, if available.
12. Live demo, if available.
13. Previous / next project navigation.

Optional sections must be hidden when the data is unavailable.

Do not create empty sections or invent project information.

### Project Detail Animations

- Page content: smooth entrance transition.
- Project title: editorial reveal.
- Cover image: subtle clip-path or scale reveal.
- Content sections: staggered scroll reveal.
- Technology labels: subtle appearance.
- Previous / next navigation: interactive hover transition.

Avoid transitions that delay access to project information.

---

# 8. Light / Dark Mode

The website must support two themes.

## Default Behavior

- First-time visitors see Light Mode.
- Visitors can manually switch to Dark Mode.
- The selected theme is stored in localStorage.
- The selected theme is restored on subsequent visits.
- If there is no saved preference, use Light Mode.

Suggested localStorage key:

`portfolio-theme`

Theme changes must apply consistently to:

- Splash screen.
- Homepage.
- Navigation.
- Custom cursor.
- Project cards.
- Project detail pages.
- Certificate gallery.
- Lightbox.
- Contact form.
- Footer.

Use CSS variables to manage the theme.

Provide a smooth but subtle transition.

The theme toggle must remain accessible and display its current state clearly.

---

# 9. Global Animation System

## 9.1 Animation Philosophy

Animations are a core part of the portfolio experience.

The website should feel alive, interactive, and carefully crafted rather than static.

Use Framer Motion as the primary animation library.

Each section may have different animation behavior, but all animations must follow a consistent visual language.

## 9.2 Animation Direction

Use a combination of:

- Fade in.
- Slide up.
- Staggered reveal.
- Scale transition.
- Clip-path reveal.
- Subtle floating motion.
- Scroll-triggered entrance.
- Interactive hover states.
- Page transitions.

## 9.3 Section-Based Animation Specification

| Section | Animation |
|---|---|
| Splash Screen | Percentage counter, progress line, fade transition |
| Navigation | Floating entrance, subtle scroll response |
| Hero | Staggered typography reveal, decorative floating elements |
| About | Scroll-triggered text and paragraph reveal |
| Selected Works | Staggered project cards, image reveal |
| Skills | Sequential category and label reveal |
| Certificates | Staggered gallery reveal, image zoom |
| Contact | Form entrance, staggered fields, focus feedback |
| Project Detail | Page entrance, cover reveal, content stagger |
| Footer | Subtle fade-in |

## 9.4 Scroll Trigger Rules

- Use viewport-based animation triggers.
- Trigger animations when elements enter the visible area.
- Avoid triggering the same entrance animation repeatedly during small scroll movements unless intentionally designed.
- Use appropriate viewport thresholds.
- Avoid excessive delay between elements.
- Ensure content remains visible if JavaScript or animations fail.

Prefer reusable animation variants and reusable reveal components instead of duplicating animation logic throughout the project.

## 9.5 Animation Timing

Suggested durations:

| Interaction | Duration |
|---|---|
| Small hover | 150–250ms |
| Button interaction | 180–300ms |
| Text reveal | 400–700ms |
| Section reveal | 500–800ms |
| Card stagger | 80–150ms delay |
| Lightbox transition | 250–400ms |
| Page transition | 250–450ms |

Use smooth easing curves.

Avoid unnecessarily long animations.

## 9.6 Performance and Accessibility

- Respect `prefers-reduced-motion`.
- Avoid excessive simultaneous animations.
- Prefer transform and opacity animations.
- Avoid expensive layout recalculations.
- Avoid heavy parallax.
- Keep animations responsive on mobile.
- Do not hide important content permanently if animation fails.
- Avoid animating large numbers of DOM elements simultaneously.

---

# 10. Download CV

The website must provide a Download CV button.

## Placement

- Hero section.
- Contact section.

## File Location

`public/files/muhammad-naufal-mufid-cv.pdf`

## Behavior

- Clicking the button downloads the PDF.
- Use a descriptive download filename.
- No database or external storage is required.
- Replacing the PDF with an updated version should not require changing the component code.

If the CV file is unavailable, do not display a broken download link.

---

# 11. Responsive Design

The website must support:

- Small mobile: 320–375px.
- Large mobile: 390–430px.
- Tablet: 768px.
- Desktop: 1024–1440px.
- Wide desktop: 1440px and above.

Requirements:

- No horizontal overflow.
- Readable typography.
- Proper image scaling.
- Accessible navigation.
- Comfortable touch targets.
- Responsive project layouts.
- Responsive certificate gallery.
- Contact form must fit mobile screens.
- Splash screen must scale appropriately.
- Custom cursor must be disabled on touch devices.
- Animations must be optimized for mobile.

---

# 12. Accessibility

- Use semantic HTML.
- Maintain proper heading hierarchy.
- All interactive elements must be keyboard accessible.
- Provide visible focus states.
- Use descriptive image alt text.
- Provide accessible labels for icon buttons.
- Lightbox must support keyboard interaction.
- Contact form must have associated labels.
- Validation messages must be understandable.
- Maintain sufficient contrast in both themes.
- Respect reduced-motion preferences.
- Custom cursor must never be the only indicator of interaction.
- Splash screen must not prevent visitors from accessing the website indefinitely.

---

# 13. Image Guidelines

Suggested asset directories:

- `public/images/projects/`
- `public/images/certificates/`
- `public/files/`

Guidelines:

- Use descriptive lowercase filenames.
- Prefer WebP for optimized images.
- Keep certificate images readable.
- Optimize screenshots before adding them.
- Use appropriate aspect ratios.
- Provide graceful fallback for missing images.
- Prioritize loading of critical initial images.
- Lazy-load images that are outside the initial viewport.
- Avoid loading every project and certificate image during the splash screen.

---

# 14. Technical and Implementation Requirements

## Frontend Stack

- React.js
- Vite
- JavaScript
- Tailwind CSS
- Framer Motion
- React Router DOM
- Lucide React

## Architecture

- Use reusable components.
- Keep content in local JavaScript data files.
- Separate layout, UI components, pages, sections, hooks, and styles.
- Avoid unnecessary dependencies.
- Keep configuration values centralized.

## Local Data

Use:

- `src/data/profile.js`
- `src/data/projects.js`
- `src/data/skills.js`
- `src/data/certificates.js`

The WhatsApp contact number must be configurable from the profile data.

## No Backend

The portfolio is a static frontend website.

Do not introduce:

- Database.
- Authentication.
- Admin dashboard.
- CMS.
- Backend server.
- Unnecessary external API.

The contact form must use the WhatsApp prefilled-message approach defined in this document.

---

# 15. Design Acceptance Criteria

The design is accepted when:

## Visual Design

- All homepage sections appear in the approved order.
- Light Mode is the default.
- Dark Mode works consistently.
- Floating navigation is distinctive but intuitive.
- Hero is typography-driven.
- The overall design follows The Digital Atelier concept.

## Splash Screen

- Appears on the first visit of a browser session.
- Displays a percentage from 0% to 100%.
- Progress is based on initial resource readiness.
- Does not replay on refresh during the same session.
- Does not replay during internal navigation.
- Transitions smoothly into the homepage.
- Does not become stuck indefinitely.

## Custom Cursor

- Works on desktop with a fine pointer.
- Has distinct interactive states.
- Does not block clicks.
- Is disabled on touch devices.
- Has a functional native cursor fallback.

## Contact Form

- Form is visible in the Contact section.
- Name, email, subject, and message are available.
- Required fields are validated.
- Email format is validated.
- WhatsApp opens with all submitted values.
- The destination number is configurable.
- The visitor can review and manually send the message.
- The website does not falsely claim delivery.

## Animation

- Hero has a typography reveal.
- Each section has appropriate scroll-triggered animation.
- Project cards have interactive hover effects.
- Skills have subtle reveal animations.
- Certificate gallery has entrance and lightbox transitions.
- Contact form has entrance and interaction animations.
- Project detail pages have smooth transitions.
- Animations remain performant and accessible.

## Core Functionality

- Project cards open dedicated detail pages.
- Certificates open in a lightbox.
- Download CV works from Hero and Contact.
- Theme preference persists.
- Responsive layouts work correctly.
- No fabricated content is displayed.
- No broken links or assets are present.

---

# 16. Final Design Direction

The final experience should feel like an elegant digital studio rather than a conventional developer template.

The website should communicate creativity through typography, composition, motion, and meaningful interactions.

The splash screen creates the first impression.

The custom cursor adds personality to desktop exploration.

The section-based animations create a sense of flow and depth.

The contact form turns the experience into a real opportunity for communication.

Every detail should support the same visual identity:

**Elegant. Interactive. Thoughtful. Distinctive.**

The final result must remain lightweight, accessible, responsive, and easy to maintain.