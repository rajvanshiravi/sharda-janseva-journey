# Sharda Janseva Journey

# SHARDA RAJ — Official Public Leadership Website
## Complete Website Development Specification

Build a premium, modern, bilingual official website for **Sharda Raj**, a public leader and social worker from Uttar Pradesh, India.

The website must establish her as an experienced public figure with a long-term public identity. It must look institutional, credible, dignified and professionally designed — not like a temporary election campaign website.

**Brand positioning:** Public Leadership | Social Justice | Social Welfare | Public Engagement

**Tagline:**  
जनसेवा • सामाजिक न्याय • जनहित  
*Public Service • Social Justice • Public Welfare*

---

# 1. TECH STACK

Use:

- React
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Lucide icons
- Supabase for database, authentication and storage
- React Router
- React Helmet Async for SEO metadata

Build reusable components and maintain clean, scalable architecture.

The website must be fully responsive and optimized for desktop, tablet and mobile.

# 2. BRAND IDENTITY AND DESIGN SYSTEM

Create a sophisticated political leadership visual identity.

### Colour palette

- Primary Red: #B5121B
- Dark Red: #8F1018
- White: #FFFFFF
- Off White: #FAFAFA
- Charcoal: #202020
- Light Grey: #F0F0F0
- Muted Grey: #737373

Use red strategically for buttons, navigation accents, headings, highlights and important visual elements.

Do not make the entire website red.

### Typography

- Hindi: Mukta or Noto Sans Devanagari
- English: Inter
- Large editorial headlines
- Excellent Hindi readability
- Consistent font hierarchy

### Visual direction

Take inspiration from premium editorial websites, institutional public leadership websites and modern Indian political communication.

Design characteristics:
- Clean and spacious layouts.
- Strong typography.
- Large authentic photographs.
- Subtle animations.
- Elegant image grids.
- Editorial-style news sections.
- Consistent spacing.
- Minimal shadows.
- Refined borders and dividers.
- Professional navigation.

Avoid:
- Excessive gradients.
- Unnecessary animations.
- Flashy effects.
- Overcrowded layouts.
- Generic AI-generated political imagery.
- Fake statistics or achievements.
- Election campaign-style banners.

# 3. WEBSITE STRUCTURE

Create the following routes:

1. /
2. /about
3. /public-journey
4. /public-service
5. /public-connect
6. /news
7. /news/:slug
8. /gallery
9. /contact
10. /privacy-policy
11. /admin

Every page must support Hindi and English.

Use a language switcher in the main navigation.

Language switching must preserve the current page wherever translations are available.

# 4. HEADER AND NAVIGATION

Create a premium sticky header.

Left:
- Sharda Raj's official logo or typographic identity.
- Name in Hindi and English.

Centre/right:
- Home
- About
- Public Journey
- Public Service
- Public Connect
- Newsroom
- Gallery
- Contact

Additional:
- Hindi / English language toggle.
- Mobile hamburger navigation.

Use a white background with a subtle bottom border.

On scrolling, keep the header compact and elegant.

# 5. HOMEPAGE

Create the homepage in the following order.

## SECTION A: HERO

Large editorial hero section.

Use a two-column desktop layout.

Left side:
Eyebrow: PUBLIC LEADERSHIP | UTTAR PRADESH

Hindi headline:
"जनता से जुड़ाव, जनसेवा का संकल्प।"

English headline:
"Connected with People. Committed to Public Service."

Supporting text:
"सामाजिक न्याय, जनकल्याण और समाज के समावेशी विकास के प्रति प्रतिबद्ध सार्वजनिक जीवन।"

English:
"A public journey shaped by social engagement, public welfare and a commitment to inclusive development."

Buttons:
- जीवन परिचय / Know Her Journey
- सार्वजनिक कार्य / Public Work

Right side:
Large authentic portrait of Sharda Raj.

Use an image placeholder until an actual photograph is uploaded.

The portrait should have an elegant editorial treatment, not an exaggerated political poster effect.

## SECTION B: INTRODUCTION

Heading:
"शारदा राज का परिचय"

English:
"About Sharda Raj"

Create a short biography section with a photograph and readable text.

Include these verified-profile details only after final confirmation:

- Former member of the Uttar Pradesh Scheduled Castes and Scheduled Tribes Commission.
- Educational background in Political Science from Rohilkhand University.
- Social work and public engagement.
- Public life and institutional experience.

Include a button:
Read Full Biography.

## SECTION C: PUBLIC JOURNEY

Create an elegant timeline.

Display significant milestones chronologically.

Use editable timeline entries from the database.

Do not invent dates, designations, awards or achievements.

## SECTION D: AREAS OF PUBLIC SERVICE

Create four editorial cards:

1. सामाजिक न्याय / Social Justice
2. महिला सशक्तिकरण / Women's Empowerment
3. जनकल्याण / Public Welfare
4. सामाजिक जागरूकता / Social Awareness

Each card should have:
- A relevant Lucide icon.
- A short description.
- Read More link.

Do not claim specific completed projects unless verified content is provided.

## SECTION E: PUBLIC CONNECT

Heading:
"जनता के बीच, जनता के साथ"

Display authentic photographs from public meetings, community interactions and social activities.

Use a clean masonry or editorial grid.

Add View All Gallery.

## SECTION F: LATEST NEWS

Create a newsroom preview with three latest published articles.

Each card should include:
- Featured image.
- Category.
- Publication date.
- Hindi/English title.
- Short excerpt.
- Read More link.

Fetch articles dynamically from Supabase.

## SECTION G: PUBLIC STATEMENT

Create a visually distinct editorial statement section.

Display the latest published statement or public message.

Allow the admin to update this content.

## SECTION H: CONTACT CTA

Headline:
"आपकी बात, हमारा संवाद।"

Supporting text:
"जनहित से जुड़े सुझाव, प्रश्न एवं संवाद के लिए संपर्क करें।"

Button:
संपर्क करें / Get in Touch.

## SECTION I: FOOTER

Include:
- Sharda Raj identity.
- Short introduction.
- Navigation links.
- Contact details.
- Social media links.
- Privacy policy.
- Copyright notice.

Use a refined dark-red or charcoal footer.

# 6. ABOUT PAGE

Create a comprehensive biography page.

Sections:

- Introduction.
- Early life and background.
- Education.
- Entry into public life.
- Institutional experience.
- Social engagement.
- Vision and values.

Use an editorial two-column layout with portrait photographs.

Keep all biography content editable through the admin dashboard.

Never fabricate biographical details.

# 7. PUBLIC JOURNEY PAGE

Create a chronological professional timeline.

Include:
- Public responsibilities.
- Institutional appointments.
- Social initiatives.
- Important public milestones.

Each timeline entry should support:
- Date or year.
- Title.
- Description.
- Optional photograph.
- Hindi and English versions.

Only publish verified information.

# 8. PUBLIC SERVICE PAGE

Create individual sections for:

- Social Justice.
- Women's Empowerment.
- Education and Awareness.
- Public Welfare.
- Community Engagement.

Each section should support:
- Heading.
- Detailed description.
- Featured photograph.
- Optional related news articles.

Use authentic activity photographs wherever possible.

# 9. PUBLIC CONNECT PAGE

Create a public engagement archive.

Include:
- Community meetings.
- Public interactions.
- Village visits.
- Public grievances and discussions.
- Social events.

Add filters by category and year.

Do not publish private contact details or personal information of citizens without consent.

# 10. NEWSROOM

Create a complete editorial newsroom.

Categories:
- Press Releases.
- Public Statements.
- News Coverage.
- Events.
- Announcements.

Features:
- Search.
- Category filtering.
- Date filtering.
- Pagination.
- Individual article pages.
- Social sharing.
- SEO-friendly URLs.

Every article must support Hindi and English.

Article fields:
- Title.
- Slug.
- Excerpt.
- Full content.
- Featured image.
- Category.
- Author.
- Publication date.
- Language.
- Published/draft status.
- SEO title.
- SEO description.

Only published articles should appear publicly.

# 11. GALLERY

Create a professional media gallery.

Tabs:
- Photographs.
- Events.
- Public Meetings.
- Videos.

Features:
- Responsive masonry grid.
- Image lightbox.
- Captions.
- Event/date information.
- Category filtering.
- Lazy loading.

Allow the admin to upload multiple images through Supabase Storage.

Use compressed image variants and appropriate alt text.

# 12. CONTACT PAGE

Create a professional contact page.

Fields:
- Full Name.
- Phone Number.
- Email Address (optional).
- Subject.
- Message.

Add:
- Office address placeholder.
- Official email placeholder.
- Official phone placeholder.
- Social media links.

Display a success confirmation after submission.

Implement server-side validation, rate limiting and spam protection.

Never expose database credentials or private information.

# 13. SUPABASE BACKEND

Connect the application to Supabase.

Create these tables:

### profiles
- id
- name_hi
- name_en
- biography_hi
- biography_en
- education
- public_designations
- profile_image
- contact_email
- contact_phone
- office_address
- social_links
- updated_at

### timeline
- id
- year
- title_hi
- title_en
- description_hi
- description_en
- image_url
- display_order
- published

### initiatives
- id
- title_hi
- title_en
- description_hi
- description_en
- category
- image_url
- published
- display_order

### news
- id
- title_hi
- title_en
- slug
- excerpt_hi
- excerpt_en
- content_hi
- content_en
- featured_image
- category
- published_at
- status
- seo_title_hi
- seo_title_en
- seo_description_hi
- seo_description_en
- created_at
- updated_at

### gallery
- id
- title_hi
- title_en
- description_hi
- description_en
- image_url
- category
- event_date
- published
- display_order

### events
- id
- title_hi
- title_en
- description_hi
- description_en
- event_date
- location
- featured_image
- published

### contact_submissions
- id
- name
- phone
- email
- subject
- message
- created_at
- status

Configure proper foreign keys where needed, indexes, constraints and database migrations.

# 14. ADMIN DASHBOARD

Create a secure protected admin panel at /admin.

Authentication:
- Supabase Auth.
- No public registration.
- Only authorized administrator accounts.
- Role-based access.
- Secure session management.

Dashboard modules:

1. Overview
2. Profile Management
3. Biography Editor
4. Timeline Management
5. Initiatives Management
6. Newsroom
7. Gallery Manager
8. Events Manager
9. Contact Enquiries
10. Website Settings

Dashboard features:

- Create, edit and delete records.
- Draft and publish functionality.
- Hindi and English content fields.
- Image upload.
- Preview before publishing.
- Search and filtering.
- Confirmation before deletion.
- Success and error notifications.

Create a clean CMS experience that non-technical staff can use.

Do not use hardcoded demo credentials.

# 15. SECURITY

Implement Supabase Row Level Security.

Public users:
- Read published content only.
- Submit validated contact enquiries.
- Cannot edit or delete content.

Administrators:
- Authenticated and authorized users can manage content.
- Only designated roles can access administrative functionality.

Never expose Supabase service-role keys in frontend code.

Use server-side validation for sensitive operations.

# 16. SEO AND PERFORMANCE

Implement:

- Unique page titles.
- Meta descriptions.
- Open Graph metadata.
- Canonical URLs.
- XML sitemap.
- robots.txt.
- Structured data for Person and Organization where appropriate.
- Image alt attributes.
- Semantic HTML.
- Hindi and English metadata.
- Clean URLs.

Performance:
- Lazy-load images.
- Optimize image sizes.
- Use WebP or AVIF when appropriate.
- Avoid unnecessary JavaScript.
- Minimize layout shifts.
- Optimize for Core Web Vitals.

# 17. RESPONSIVE DESIGN

Desktop:
- Spacious editorial layouts.
- Large typography.
- Wide portrait photography.

Tablet:
- Two-column responsive sections.
- Compact navigation.

Mobile:
- Optimized single-column layout.
- Accessible hamburger menu.
- Large touch targets.
- Readable Hindi typography.
- Responsive image crops.
- Fixed contact shortcut where appropriate.

# 18. FINAL DESIGN REQUIREMENTS

The overall result must feel like a premium official public leadership website.

It should combine:
- Institutional credibility.
- Modern Indian political design.
- Editorial storytelling.
- Professional photography.
- Excellent bilingual support.
- Easy content management.

Do not make the website look like:
- A generic NGO template.
- An e-commerce website.
- A temporary election landing page.
- A social media profile.
- An overdecorated political poster.

Use realistic placeholders for all missing factual information.

Do not invent achievements, news coverage, awards, public statistics, endorsements, testimonials or contact information.

# 19. DEVELOPMENT PROCESS

Build in phases:

Phase 1: Design system, navigation and homepage.

Phase 2: All public-facing pages and bilingual functionality.

Phase 3: Supabase integration and database schema.

Phase 4: Authentication and admin dashboard.

Phase 5: SEO, accessibility, security and performance.

Phase 6: Responsive testing and production deployment.

First deliver a complete polished frontend with realistic placeholder content. Then integrate the backend and CMS.

Do not leave non-functional buttons, broken links, empty sections or fake forms.

Before completion, test every route, language switch, admin workflow, image upload and contact submission.

**FINAL GOAL: Create the official digital home of Sharda Raj — a credible, enduring platform documenting her public life, experience, work and connection with people.**

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/23b51963-e7d0-44b8-8364-0e31ff0b6a43).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
