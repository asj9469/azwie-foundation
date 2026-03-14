# Azwie Foundation Website — Project Context

## Client
Dr. Ji-Young An, PhD, MPH, BSN — Founder of the Azwie Foundation (Mount Laurel, New Jersey).

## Goal
Build a portfolio/website for the Azwie Foundation using **Next.js** (deployed to Vercel), with a **warm, organic aesthetic** (earthy greens, natural feel matching the Azwie tree logo motif).

## Source Materials
- **Full CV** (PDF): Contains 40+ peer-reviewed publications, education history (PhD NYU, MPH Seoul National, MS UPenn, BSN Korea University), research grants, awards, academic appointments, editorial board service, book chapters, and invited lectures.
- **Paper screenshot**: First page of "Digital Games for Cognitive Enhancement in Healthy Older Adults" (Games For Health Journal, 2025) showing Azwie Foundation as institutional affiliation (#3).
- **Reference HTML** (`azwie-foundation.html`): A static HTML prototype that the client prefers for its hero design and section structure. This should be used as the design reference.

## Key Design Preferences (from the HTML prototype)
1. **Hero**: Light cream/green gradient background (NOT dark), centered layout with SVG tree illustration, large serif title "Azwie Foundation", tagline "Bridging Health, Culture, and Community", and a simple "Explore Our Work ↓" scroll hint.
2. **Section headers**: Clean English section titles (e.g., "Academic Appointments & Global Experience", "Making an Impact Beyond the Classroom", "In the Press", "Academic Background").
3. **Typography**: Cormorant Garamond (serif display), DM Sans (body).
4. **Color palette**: --green-deep: #2D5016, --green-mid: #4A7C2E, --green-light: #7BAF4C, --green-pale: #C5D9A4, --green-wash: #EDF4E1, --cream: #FAFAF5, --bark: #3E2F1C.

## Site Sections (matching the HTML prototype structure)

### 1. Hero
- Centered, light background with radial gradient blobs
- SVG tree illustration (circles + trunk)
- "Azwie Foundation" title, tagline

### 2. About the Foundation
- Section label + title: "Advancing Global Health Through Research & Service"
- Two-column: left = description text + focus area pills (Immigrant & Multicultural Mental Health, Domestic Violence, LGBTQ+ Health, Youth Depression & Anxiety, Health Informatics, Digital Health Interventions), right = credential cards (Education, Publications, Global Reach, Academic Posts)

### 3. Academic Activities
- "Academic Appointments & Global Experience"
- Two-column: Academic Appointments (NYU, Stanford, Rutgers, Seoul National, UH) + Global Experience (WHO, KOICA, KNIH, KDCA, KIHASA)

### 4. Research & Publications
- Featured cards for 4 Azwie-affiliated / key papers (with "Azwie Foundation" badges and DOI links):
  - Chung et al. (2025) Digital games for cognitive enhancement — Games For Health Journal
  - Jang et al. (2023) Artificial neural network analysis — IJACT
  - An et al. (2020) u-Healthcare service case study — Korean Journal of Converging Humanities
  - An et al. (2019) Health literacy among Chinese immigrants — Public Health Nursing
- Full publication list (40+ papers) with show/hide toggle, displayed as year + title + journal

### 5. Community Engagement
- "Making an Impact Beyond the Classroom"
- Four cards in a grid:
  - **Cultural Diversity**: Immigrant communities, multicultural families, health literacy
  - **Youth Development**: Youth depression/anxiety, digital health tools, evidence-based interventions
  - **Minority Advocacy**: Marginalized communities, health disparities, inclusive policy
  - **Volunteering**: Community service, health screenings, educational workshops, outreach
- Photo grid below cards (placeholder for now — will have many photos, consider **carousels/auto-rotation** for each category or one shared gallery)

### 6. Media Exposés
- "In the Press"
- Placeholder section for news articles, interviews, press features

### 7. Education
- "Academic Background"
- Timeline format:
  - MS Mental Health Counseling — UPenn (Summer 2026–Present)
  - PhD — NYU (2005), Doctoral Valedictorian
  - MPH — Seoul National University (2000)
  - BSN — Korea University (1998)

### 8. Footer
- "azwie Foundation" branding
- Explore links, contact (Azwie.Foundation@gmail.com, Mount Laurel NJ)

## Photo Handling
- The client has **many photos** organized into the community engagement subcategories
- Photos were shared via Google Drive (to anson.goo313@gmail.com) but aren't accessible yet
- Use **placeholder images** for now; the layout should support **carousels / auto-rotating galleries** since there will be many photos per category
- Photos will fall under: Academic activities, Community engagement (Cultural diversity, Youth development, Minority advocacy, Volunteering), and Media exposés

## Page Order & Narrative Flow

**Final Section Sequence (as of March 2026):**
1. **Hero** — Introduction with call-to-action
2. **About the Foundation** — Mission and focus areas
3. **Credentials** — Foundation, education, and global experience
4. **Community Engagement** — Impact and community programs
5. **Research & Publications** — Peer-reviewed work and grants
6. **Media** — Media coverage and public appearances
7. **Founder Teaser** — Personal story and profile link ← *Moved to end for stronger engagement funnel*
8. **Contact** — Email and location information

**Rationale for Founder Placement at End:**
- **Better Narrative Arc**: Content flows from impact (Community) → credibility (Research) → validation (Media) → person (Founder) → action (Contact)
- **Stronger Engagement Funnel**: "I'm impressed by this work → who is this person? → I want to connect"
- **Humanization Effect**: Founder section (personal story) creates warmer handoff to Contact form than ending on contact info alone
- **Natural CTA Flow**: "Meet Dr. An → View Full Profile → Contact Us" creates logical progression from introduction to deeper engagement

## Technical Notes
- Framework: Next.js (App Router)
- Styling: Tailwind CSS with custom color tokens
- Deployment: Vercel
- Scroll-reveal animations on sections
- Mobile responsive with hamburger nav
