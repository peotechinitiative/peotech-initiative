# PeoTech Initiative — Premium Redesign Complete

## Latest upgrade: 3D orbital hero carousel
- **Orbital carousel replaces the single hero photo.** Six existing community images sit on a real CSS 3D ring (`perspective: 1400px`, `preserve-3d`, `translateZ` radius) so the front frame curves away to the left while the next frame sweeps in from the right along the same circular path.
- **Interaction**: pointer hover orbits continuously every 3.2s (stopping the moment the pointer leaves), plus prev/next buttons, six dots, `←`/`→`/`Home`/`End` keys, touch swipe and tap. Shortest-arc navigation keeps dot jumps to a single turn, and the sequence loops indefinitely.
- **Presentation**: consistent 4:3.7 frames and 30px radii, dimmed side frames, gold ground shadow, glass `01 / 06` count and a glass control pill; the ring radius is recalculated from the viewport on resize so side frames peek correctly at every breakpoint.
- **Accessibility**: a live region announces the active image; non-front frames are `aria-hidden`; the viewport is keyboard-focusable. Motion plays for every visitor, matching the site-wide always-on motion policy — the carousel does not fall back to a static image when the OS requests reduced motion.
- **Preserved**: `#heroStage` keeps its scroll parallax; the background hero slideshow, nav/drawer, modals and forms are untouched.
- Status: implemented locally and verified in the preview; **not pushed yet**.

## Previous upgrade: integrated navigation, stories and contact
- **One navigation system** across the desktop bar, mobile drawer and footer: the same six destinations (Home, About, Programs, Projects, News, Contact), shared scroll-spy, `aria-current` state, and a sliding gold indicator.
- **Programs deep links**: the drawer's Programs layer links to each program card (`#digital-skills`, `#software-development`, `#community-outreach`, `#ict-consultancy`, `#research-innovation`, `#women-in-technology`), highlights the target card, and keeps the matching sub-link active while scrolling.
- **News now opens**: each news card opens a populated story modal with image, date, category and body copy.
- **Forms are wired for email handoff**: contact and newsletter forms validate, compose a message and open the visitor's email app addressed to `info@peotechinitiative.org`; the old fake “Sent Successfully!” state is gone.
- **Real social destinations**: Instagram and TikTok only, in the drawer and footer. Removed the dead Facebook/LinkedIn/YouTube placeholders.
- **Shareable metadata**: canonical URL, Open Graph, Twitter card and NGO JSON-LD added.
- Status: implemented locally and verified in the preview; **not pushed yet**.

## Previous upgrade: morphing nav + layered drawer
- **Morphing navigation**: the full-width bar dissolves into a floating glass pill as you scroll, the logo compresses, and a single gold underline slides between the active/hovered links.
- **Layered drawer** (mobile/tablet): a slide-out navy panel with a root menu and a stacked **Programs** sub-panel. Includes scroll lock, scrim + Escape to close, focus trap/restore, `inert`/ARIA state, and staggered link reveals.
- **Motion is always on** for every visitor; the user explicitly asked to remove the OS reduced-motion gating (accessibility trade-off accepted).
- Founder appears as a facilitator in the About scene and the Digital Skills program card. Founded **2022**.

## Summary
The PeoTech Initiative website has been redesigned from a static Bootstrap 5 site into a premium, professional "multi-billion-website" look with full motion/VFX, photography, and responsiveness. It is live at https://peotechinitiative.github.io/peotech-initiative/ (project subpath).

## What Was Accomplished

### 1. Visual Design System
- **Palette**: Navy `#0B2545` + warm gold `#E9A23B` + cool paper `#F7F9FC`; green/purple only as minor accent tones
- **Typography**: **Sora** (display, wght 500/600/700/800) + **Inter** (body, wght 400/500/600/700), replacing Poppins
- **Navbar**: Crisp solid white (not translucent), logo-only brand, navy **Get Involved** CTA
- **Tokens**: CSS custom properties for colors, spacing, shadows, radii — fully themable

### 2. Photography — 12 Royalty-Free Nigerian Community Images
All temporary images are on-theme, royalty-free Unsplash photos depicting:
- **Hero**: Three young Nigerian women learning together with laptops (`hero-community.jpg`) + woman focused on laptop (`hero-women.jpg`)
- **About**: Founder facilitator in the community training scene (`about-facilitator.jpg`)
- **Programs**: Founder facilitator guiding a participant (`program-facilitator.jpg`)
- **News**: Digital literacy workshop (`news-workshop.jpg`), Community ICT outreach (`news-outreach.jpg`), Innovation bootcamp (`news-bootcamp.jpg`)
- **Projects**: Digital Literacy Program practical session (`project-literacy.jpg`)
- All images optimized 85–171 KB, appropriately cropped for hero (900×1035), founder scenes (1200×960 and 1200×750), news (800×500)

### 3. Motion & VFX System (Section 17)
- **Hero entrance**: Staggered fade-up from hero-copy (5-step delay), hero-stage slide-in
- **Scroll progress bar**: Fixed-top gradient bar showing scroll position
- **Section underline**: Animated draw-in on scroll-inview (`.section-title::after`)
- **Button sheen**: Moving gradient sweep on all `.btn` variants on hover
- **Card spotlight**: Subtle radial cursor glow that follows pointer on `.project-card` and `.news-card`
- **Parallax**: Hero stage slow vertical drift on scroll
- **Motion policy**: motion always plays, regardless of the OS reduced-motion setting (user request; accessibility trade-off accepted)

### 4. Restructured Sections
- **Hero**: Split layout — copy left, 3D orbital image carousel right; hero orb animation, floating location chip, animated gradient orbs, subtle grid overlay
- **About**: Full-screen diagonal photo panel — the founder/facilitator scene bleeds edge-to-edge on the left, cut by a diagonal edge with a gold seam; the diagonal curtain wipes open on first view, the diagonal outline then sweeps as you scroll, and the photo drifts aggressively behind it. The mission/values copy animates in from the right as the photo settles. Stacks to a full-bleed diagonal-masked photo above the text on tablet/mobile
- **Mission & Vision**: Added a floating 3D network-sphere visual (canvas-rendered wireframe sphere, glowing interconnected nodes, drifting particles; slow continuous orbit, mouse-tilt with smooth return, reduced-motion static fallback) beside the section heading — text stays one side, 3D visual the other; cards untouched. Mission copy now fades/slides in on scroll reveal (desktop + mobile). *(Removed in the following pass per user feedback: sphere removed, section restored)*
- **Projects**: 7/5 "feature + two stacked" grid; feature cards have photo media panel + navy/green/purple icon panels; mini-cards use inline SVG icons only; hover lifts card + expands shadow; modal reads `data-icon`/`data-tone`/`data-tag`/`data-details`
- **News**: Photo-led cards with date/category chips (15 JUL, 22 JUL, 28 JUL), motion on hover (lift + shadow + img scale)
- **Partners**: Wordmark badges (TechAid, Green Future, EduFirst, Code Nigeria) replacing grayscale logos; color on hover
- **Testimonials**: Quote cards with large opening quote glyph, author avatars with initials
- **Contact**: Form with `form-floating` labels, proper `name` attributes, `mailto:`/`tel:` links; map iframe; ratio’d map container
- **Newsletter**: Full-width input + subscribe button, grayscale map iframe
- **Footer**: Solid navy, social icons with gold on-hover, reduced-links styling

### 5. Icon System
- **27 inline SVG sprites** (24px grid, 1.75 stroke, `currentColor`, `stroke-linecap: round`, `stroke-linejoin: round`)
- **Font Awesome CDN completely removed** — all 30 icon references now use the inline sprite
- Icon chips restyled for SVG (soft blue → gold on hover)

### 6. Responsiveness (Section 18)
- **1440px desktop**: Full hero split, 3-column cards, 4 partner wordmarks
- **1024px**: Hero stacks; cards switch to 2-column; partner wordmarks adjust
- **768px**: Hero single-column; cards 1-column; partner wordmarks smaller
- **390px mobile**: Hero single-column (stat card drops), hero-mini hidden, cards full-width, navigation full-width, partner wordmarks single line

### 7. Key File Changes
- **`index.html`**: Shared nav/drawer/footer destinations, program anchor IDs, news story data + modal, real Instagram/TikTok links, form notes/status, canonical/OG/Twitter/JSON-LD metadata, hero and founder imagery
- **`style.css`**: Morphing nav, layered drawer, synced active states, program target highlight, news modal media, form status/note styling, responsive rules, motion system
- **`script.js`**: Shared scroll-spy for nav/drawer/footer, sliding underline, program deep-link tracking, news modal, email-handoff forms, anchor scrolling with hash updates, 3D orbital carousel (hover/dots/keys/swipe), About diagonal scroll motion, hero parallax/slideshow, project modal

### 8. Deployment
- Live at **https://peotechinitiative.github.io/peotech-initiative/** (project subpath)
- Previous upgrade shipped as `148006b`; carousel and integrations shipped as `5447e3b`; always-on carousel motion fixed in `cab44ec` + cache-busted asset links in `6bafe1f`; About diagonal upgrade shipped after that

## Browser Testing
- ✅ Desktop 1440px: no horizontal overflow, no console errors, nav/scroll-spy and project/news modals verified
- ✅ Mobile 390px and 320px: drawer, Programs layer, anchor landing and forms fit without horizontal overflow
- ✅ Tablet 768px: layout and drawer verified
- ✅ Motion runs regardless of OS reduced-motion setting (by request), including the hero carousel
- ✅ Hero carousel: next/prev, dots, keyboard, touch swipe and hover auto-advance verified; all six images load; no overlap or horizontal overflow at 1440/768/390/320
- ✅ Lazy images loaded, no duplicate IDs, no missing anchor targets, social links resolve
- ✅ About diagonal panel: curtain reveal + scroll drift verified at 1440/1280/1024/768/390; no horizontal overflow; gold seam follows the computed 16% cut; badge readable at every width

## Files Modified
- `peotech-initiative/index.html` — integrated nav/drawer/footer, program anchors, news modal, forms, social links, SEO metadata
- `peotech-initiative/style.css` — morphing nav, drawer, active states, program highlighting, news modal, form feedback
- `peotech-initiative/script.js` — shared scroll-spy, news modal, form email handoff, anchor scrolling/hash updates
- `peotech-initiative/images/` — hero, program, news and founder photography; logo optimized to 85 KB

## Next Step
Live on `main`. Next pass: review the About diagonal on a real device and refresh if the old cached bundle appears.