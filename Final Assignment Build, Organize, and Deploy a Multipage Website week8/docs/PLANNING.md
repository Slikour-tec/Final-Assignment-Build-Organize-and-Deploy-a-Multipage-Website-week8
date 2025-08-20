
# Planning & Information Architecture

**Purpose:** Portfolio + studio site for showcasing web design, branding, and photography, and capturing leads.

**Pages (5):**
- Home — value proposition, services highlights, recent work
- About — skills, approach, short bio
- Services — packages and pricing snapshot
- Gallery — filterable showcase (web / brand / photo)
- Contact — form with client-intent prompts

**User Journey:**
1. Land on Home → understand offering in < 5s → CTA to Gallery or Contact.
2. Explore Gallery → filter to interest → proceed to Contact.
3. Validate expertise via About/Services → convert via Contact form.

**Layout Sketch (per page):**
- **Header:** logo/title, primary nav, theme toggle, mobile menu
- **Hero:** page kicker + H1 + supporting copy
- **Content:** cards, grids, reveal-on-scroll
- **Footer:** copyright, tech badges

**Navigation Map:**
Home ↔ About ↔ Services ↔ Gallery ↔ Contact (all pages cross-linked via header/footer).

**Accessibility & Performance:**
- Semantic HTML5 landmarks (`header`, `main`, `section`, `nav`, `footer`)
- Color contrast considered for dark/light themes
- Reduced motion friendly: reveal uses IntersectionObserver (no heavy libs)
- Images: externally hosted placeholders for demo; replace with local assets before ship

**Responsive Strategy:**
- Mobile-first CSS, grid switches at 900px and 700px
- Sticky header with accessible toggles
